<?php
require_once __DIR__.'/Ledger.php';

function replay(int $points, int $day): array
{
    $book = new Ledger(['B'=>[1,30,120], 'A'=>[1,10,60], 'C'=>[15,40,50]]);
    $receipt = $book->pay('T1', 5, 210, 30, $points);
    $after = $book->available();
    $refund = $book->refund('T1', $day);
    $final = $book->available();
    return compact('receipt','after','refund','final');
}

if (realpath($_SERVER['SCRIPT_FILENAME']) === __FILE__) {
    $cases = [];
    foreach ([40,100,180] as $points) {
        foreach ([8,10,16,30] as $day) $cases["$points-$day"] = replay($points, $day);
    }
    echo 'const cases = '.json_encode($cases, JSON_PRETTY_PRINT).";\n";
}
