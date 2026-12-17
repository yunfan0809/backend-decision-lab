<?php
require __DIR__.'/replay.php';
function check(bool $ok): void {
    if (!$ok) throw new RuntimeException('failed at line '.debug_backtrace()[0]['line']);
}
function rejects(callable $action): void {
    try { $action(); } catch (DomainException) { return; }
    throw new RuntimeException('expected rejection');
}
foreach (range(0,180) as $p) {
    foreach (range(5,40) as $d) {
        $r = replay($p,$d);
        check($r['receipt']['cash'] === 180-$p);
        check(($r['receipt']['debits']['A'] ?? 0) === min(60,$p));
        check(array_sum($r['after']) === 180-$p);
        check(array_sum($r['refund']) === $p);
        check($r['refund']['expired'] === ($d >= 30 ? $p : ($d >= 10 ? min(60,$p) : 0)));
        check(array_sum($r['final']) === 60*($d<10)+120*($d<30)+50*($d>=15 && $d<40));
    }
}
$b = new Ledger(['x'=>[0,4,10]]);
rejects(fn()=> $b->pay('a',1,20,0,11));
rejects(fn()=> $b->pay('a',1,10,2,9));
rejects(fn()=> $b->refund('missing',1));
check($b->available() === ['x'=>10]);
$pay = fn()=> $b->pay('a',1,10,0,8);
check($pay() === $pay() && $b->available()['x'] === 2);
rejects(fn()=> $b->pay('a',1,10,0,7));
rejects(fn()=> $b->refund('a',0));
check($b->refund('a',2) === $b->refund('a',3) && $b->available()['x'] === 10);
echo "Ledger OK · 6516 scenarios + replay and rejection checks\n";
