const a = ["BTC","ETH","HYPE","SOL","ZEC","DOGE","PENDLE","TAO","MEGA","XRP","AAVE","APE","FARTCOIN","MON","kPEPE","PAXG","PENGU","VVV","WLFI","SUI","CHIP","BIO","PUMP","BNB","WLD","LINK","TRUMP","LIT","XPL","NEAR","XMR","AVAX","WIF","AXS","ENA","CRV","ONDO","ZRO","LDO","DASH","POL","SPX","ADA","REZ","TRX","APT","kSHIB","ZEREBRO","ARB","LTC","TRB","JUP","TURBO","BLAST","2Z","GAS","ACE","BOME","POLYX","VINE","CFX","YZY","DOOD","0G","SCR","MEME","DYM","SOPH","ENS","USUAL","PROVE","GMT","TNSR","IOTA","XAI","NOT","RSR","LAYER","MEW","UMA","FTT","HMSTR"]

const b = ["BTC","ETH","SOL","HYPE","PAXG","XRP","DOGE","FARTCOIN","ZEC","TAO","XPL","PUMP","KPEPE","SUI","VVV","ALGO","LIT","LINK","ADA","MON","JUP","ENA","AVAX","ZRO","BLUR","AAVE","BNB","CRV","XMR","NEAR","ASTER","WLD","UNI","BCH","SEI","APT","LTC","LDO","WLFI","ARB","XLM","VIRTUAL","TRUMP","FET","MORPHO","HEMI","DOT","ONDO","WIF","PENGU","SPX","KBONK","DYDX","TRX","STRK","IP","RENDER","AIXBT","AERO","CHILLGUY"]

const aSet = new Set(a.map(x => x.toUpperCase()))
const bSet = new Set(b.map(x => x.toUpperCase()))

const onlyInA = [...aSet].filter(x => !bSet.has(x))
const onlyInB = [...bSet].filter(x => !aSet.has(x))

console.log("มีใน A แต่ไม่มีใน B:", onlyInA.sort(), onlyInA.length)
console.log("มีใน B แต่ไม่มีใน A:", onlyInB.sort())