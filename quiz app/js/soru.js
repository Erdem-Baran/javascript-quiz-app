function soru(soruMetni, cevapSecenekleri, dogruCevap){
    this.soruMetni = soruMetni;
    this.cevapSecenekleri = cevapSecenekleri;
    this.dogruCevap = dogruCevap;
}

soru.prototype.cevabiKontrolet = function(cevap){
    return cevap === this.dogruCevap;
}


const soruListesi = [
    new soru("1- Hangisi javascript paket yönetim uygulamasıdır?", {a: "Node.js", b: "TypeScript", c: "Nuget", d: "Npm"}, "d"),
    new soru("2- Hangisi frontend kapsamında değerlendirilmez?", {a: "css", b: "html", c: "javascript", d: "sql"}, "d"),
    new soru("3- Hangisi backend kapsamında değerlendirilir?", {a: "node.js", b: "typescript", c: "angular", d: "react"}, "a"),
    new soru("4- Hangisi javascript programlama dilini kullanmaz?", {a: "react", b: "angular", c: "vuejs", d: "asp.net"}, "d")
];
