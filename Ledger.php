<?php
declare(strict_types=1);

final class Ledger
{
    private array $orders = [];
    private int $day = 0;

    // Each lot is [activation day, exclusive expiry day, remaining points].
    public function __construct(private array $lots)
    {
        foreach ($lots as [$start, $end, $qty]) {
            if ($start >= $end || $qty < 0) throw new InvalidArgumentException('lot');
        }
        uasort($this->lots, fn($a, $b) => $a[1] <=> $b[1]);
    }

    private function advance(int $day): void
    {
        if ($day < $this->day) throw new DomainException('clock regression');
        $this->day = $day;
    }

    public function available(): array
    {
        return array_map(fn($lot) => $lot[2], array_filter($this->lots,
            fn($lot) => $lot[0] <= $this->day && $this->day < $lot[1]));
    }

    public function pay(string $id, int $day, int $price, int $coupon, int $points): array
    {
        $request = [$day, $price, $coupon, $points];
        if (isset($this->orders[$id])) {
            if ($this->orders[$id]['request'] !== $request) throw new DomainException('order conflict');
            return $this->orders[$id]['receipt'];
        }
        if (min($price, $coupon, $points) < 0 || $points > $price - $coupon) {
            throw new DomainException('invalid discount');
        }
        $this->advance($day);
        $remaining = $points;
        $debits = [];
        foreach ($this->available() as $key => $qty) {
            if (!$remaining) break;
            if (!$qty) continue;
            $debits[$key] = min($remaining, $qty);
            $remaining -= $debits[$key];
        }
        if ($remaining) throw new DomainException('insufficient balance');
        foreach ($debits as $key => $qty) $this->lots[$key][2] -= $qty;
        $receipt = ['cash' => $price - $coupon - $points, 'debits' => $debits];
        $this->orders[$id] = compact('request', 'receipt');
        return $receipt;
    }

    public function refund(string $id, int $day): array
    {
        if (!isset($this->orders[$id])) throw new DomainException('unknown order');
        if (isset($this->orders[$id]['refund'])) return $this->orders[$id]['refund'];
        $this->advance($day);
        $restored = $expired = 0;
        foreach ($this->orders[$id]['receipt']['debits'] as $key => $qty) {
            if ($day >= $this->lots[$key][1]) {
                $expired += $qty;
            } else {
                $this->lots[$key][2] += $qty;
                $restored += $qty;
            }
        }
        return $this->orders[$id]['refund'] = compact('restored', 'expired');
    }
}
