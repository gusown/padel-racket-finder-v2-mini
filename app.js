// All specs, test ratings, prices and links: padelreference.com product pages (December 2026).
// `retired`: no longer listed by the shop. Still selectable as "my current racket", never recommended.
const PADELREFERENCE_DATA = [
  { name: "HEAD Extreme Pro 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-extreme-pro-2026", image: "https://www.padelreference.com/storage/26336/Raquette-de-padel-Head-Extreme-Pro-2026-Face_03eecb49-db9b-42c7-a981-d0629cfd7827.webp", price: 249.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 7, comfort: 7, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "HEAD Coello Motion 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-coello-motion-2026", image: "https://www.padelreference.com/storage/22257/hqrVnnKtQpdmeYFEL64oEnl3VQ1BXt-metaMS5wbmc%3D-.webp", price: 209.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "HEAD Radical Motion 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-radical-motion-2026", image: "https://www.padelreference.com/storage/21773/IeGShXWxjrUdoTBQQPglSvzVsrNdZz-metaMjIyMDQ2IFJhZGljYWwgTW90aW9uIDIwMjZfMl8xIEtvcGllLnBuZw%3D%3D-.webp", price: 149.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 8, effect: 6, tolerance: 9 } },
  { name: "HEAD Coello Vibe 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-coello-vibe-2026", image: "https://www.padelreference.com/storage/22263/EN9a0GJvbyTc4TCBRTgMkdP18QQFhS-metaMS5wbmc%3D-.webp", price: 109.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 7, comfort: 9, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "HEAD Xenon 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-xenon-2026", image: "https://www.padelreference.com/storage/25598/raquette-de-padel-head-xenon-2026-face.webp", price: 59.9, shape: "Round", weight: 363, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Adidas Metalbone 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-35-2026", image: "https://www.padelreference.com/storage/20340/sYCWhWTghFUrNzTRiFlVq07xXrjb51-metaSkQtWHF3dmcucG5n-.webp", price: 249.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Adidas Cross It Light 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-light-35-2026", image: "https://www.padelreference.com/storage/20571/wCwASkSGFT9k64OitaJ1kYs1Gla5eh-metaMWoxWHEzVmcucG5n-.webp", price: 197.9, shape: "Round", weight: 357.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Adidas Cross It Team Control 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/palas-de-padel/p/adidas-cross-it-team-control-35-2026", image: "https://www.padelreference.com/storage/21302/bB2t2g8BvCJ9nMgwkyzzSrCcxuZBRI-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLUNyb3NzLUl0LVRlYW0tQ29udHJvbC0yMDI2LUZhY2UucG5nLndlYnA%3D-.webp", price: 149.90, shape: "Round", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Babolat Technical Viper 3.0", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-technical-viper-3-padel-racket", image: "https://www.padelreference.com/storage/22696/f1Qx1rUcLx6SNc4xNzDPeAdex84crs-metaMS5wbmc%3D-.webp", price: 234.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 6, comfort: 7, maneuverability: 6, effect: 9, tolerance: 6 } },
  { name: "Babolat Veron Juan Lebron 3.0 2026", brand: "Babolat", url: "https://www.padelreference.com/en/babolat-padel-rackets/p/babolat-veron-juan-lebron-3.0-2026", image: "https://www.padelreference.com/storage/21016/VRswmWAQ16xXlJbIzr93BIBneL3qOV-metaMS5wbmc%3D-.webp", price: 164.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Babolat Air Veron 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-air-veron-2026-padel-racket", image: "https://www.padelreference.com/storage/22654/MvvY8bR18eLojM1eNxXxSPnfCVPHUX-metaMS5wbmc%3D-.webp", price: 179.9, shape: "Teardrop", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 7, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Babolat Air Origin 2025", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-air-origin-2025", image: "https://www.padelreference.com/storage/17554/DfbgljEbx6PjcEiR4UnvQqkyiHSwoA-metaUmFxdWV0dGUtZGUtcGFkZWwtQmFib2xhdEFpci1PcmlnaW4tMjAyNS1GYWNlXzEyMDB4LndlYnA%3D-.webp", price: 78.9, shape: "Teardrop", weight: 345, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 7, comfort: 8, maneuverability: 9, effect: 4, tolerance: 9 } },
  { name: "Babolat Counter Origin 2025", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-counter-origin", image: "https://www.padelreference.com/storage/17544/ZW2moQ1ATPGjcKN4rT1B8xHtHClWVs-metaUmFxdWV0dGUtZGUtcGFkZWwtQmFib2xhdC1Db3VudGVyLU9yaWdpbi0yMDI1LUZhY2VfMTIwMHgud2VicA%3D%3D-.webp", price: 85.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 4, control: 7, comfort: 8, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Wilson Bela Pro V3 2025", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-bela-pro-v3-2025", image: "https://www.padelreference.com/storage/16658/0aT0GmC2YriC5JAo0QwbRqSthhOCIh-metad2lsc29uLWJlbGEtcHJvLXYzLTIwMjUuanBn-.webp", price: 199.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 6, effect: 7, tolerance: 7 } },
  { name: "Wilson Defy V1 2025", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-defy-v1-2025", image: "https://www.padelreference.com/storage/14948/A13XUARoGwdPR6RoFxgXaSUAOVRMht-metaMS53ZWJw-.webp", price: 149.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 5, effect: 9, tolerance: 6 } },
  { name: "Wilson Blade V4 2026", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-blade-v4-2026", image: "https://www.padelreference.com/storage/25465/Raquette-de-padel-Wilson-Blade-V4-2026-Face_46fd3774-dca0-47d1-bade-d7e0decac61a.png.webp", price: 119.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Wilson Optix V2 Lite Lilac", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-optix-v2-lite-lilac", image: "https://www.padelreference.com/storage/24863/Raquette-de-padel-wilson-optix-v2-lite-bleu-face.png.webp", price: 69.9, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 8, comfort: 8, maneuverability: 9, effect: 5, tolerance: 8 } },
  { name: "Bullpadel Vertex 03 Light X-Series", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-03-light-x-series", image: "https://www.padelreference.com/storage/15677/j3HBRbojimblrN8QyogpD38fjXZFoQ-metaMS53ZWJw-.webp", price: 149.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 9, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Hack 04 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-04-26", image: "https://www.padelreference.com/storage/18669/BUvPSSXYXvdx7JDheMWHu1V32ojDBs-metaQlVMTFBBREVMSEFDSzA0MjAyNlBBUVVJVE9OQVZBUlJPX1BhbGFfMV85NjB4OTYwX2Nyb3BfY2VudGVyLmpwZy53ZWJw-.webp", price: 199.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Neuron 02 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-neuron-02-2026", image: "https://www.padelreference.com/storage/18817/c5VYJ9Y3AelxwkKpnMlfI46QJxFxsP-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLU5ldXJvbi0wMi0yMDI2LUZhY2UucG5nLndlYnA%3D-.webp", price: 205.9, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Vertex 05 Hybrid 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-hybrid-2026", image: "https://www.padelreference.com/storage/18620/oLn8h18tGiiQX1xqfyJbks8CjGvz89-metadmVydGV4MDVoeWJyaWQyNi5qcGcud2VicA%3D%3D-.webp", price: 224.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Bullpadel Flow 27", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-flow-27", image: "https://www.padelreference.com/storage/26272/1.webp", price: 269.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "NOX X-Hero Blue 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-x-hero-blue-2026", image: "https://www.padelreference.com/storage/19650/NlSmlXttZvbHE7lpmes8CW1io6Rj7z-metaMS5qcGc%3D-.webp", price: 64.90, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 8, comfort: 8, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "NOX X-One Silhouette 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/padel-racket-nox-x-one-silhouette-2026", image: "https://www.padelreference.com/storage/25297/fiche-produit-%287%29.webp", price: 84.90, shape: "Round", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 4, control: 7, comfort: 9, maneuverability: 9, effect: 6, tolerance: 8 } },
  { name: "NOX ML10 Ventus Control 3K 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ml10-ventus-control-3k-2026", image: "https://www.padelreference.com/storage/19731/cc9oRdPEb6uG9Ikb88fpl7KLsGrWRU-metacmFxdWV0dGUtZGUtcGFkZWwtbm94LW1sMTAtdmVudHVzLWNvbnRyb2wtM2stZmFjZS53ZWJw-.webp", price: 225.90, shape: "Round", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX AT10 Genius 12K Alum Xtrem 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-AT10-genius-12K-alum-xtrem-2026", image: "https://www.padelreference.com/storage/19693/THphKZTM74l1BdclZynUO9969xkm5u-metabm94LWF0MTAtbHV4dXJ5LWdlbml1cy0xMmstYWx1bS14dHJlbS0yMDI2LndlYnA%3D-.webp", price: 234.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 10, comfort: 7, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "NOX EA10 Ventus Attack 12K Xtrem 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-EA10-ventus-attack-12K-xtrem-2026", image: "https://www.padelreference.com/storage/19735/qzwjvXHVjwojr43owQUo0s1JhAjGnE-metaZWExMC12ZW50dXMtYXR0YWNrLTEyay14dHJlbS1ieS1lZHUtYWxvbnNvLXBlYTEwdmVudHVzYTEyMjYtODQzNTc3ODkwM.webp", price: 234.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Siux Beat Play Control 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-beat-play-control-2026", image: "https://www.padelreference.com/storage/19219/qB5CH2LdkxqF58KOGBMxH4jXgike1l-metaYmVhdCBjb250cm9sLnBuZw%3D%3D-.webp", price: 78.90, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 6, comfort: 8, maneuverability: 8, effect: 5, tolerance: 9 } },
  { name: "Siux Astra Go Control 2026", brand: "Siux", url: "https://www.padelreference.com/en/siux-padel-rackets/p/siux-astra-go-control-2026", image: "https://www.padelreference.com/storage/21859/WXiAQRf3GlUQUAD96APueImpEI5JyZ-metaMS5qcGc%3D-.webp", price: 94.90, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 6 } },
  { name: "Siux Trilogy Elite 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-trilogy-elite-2026", image: "https://www.padelreference.com/storage/19174/4w6f89jpyV3nebYLxwN0VNgGMJVzut-metaMS5wbmc%3D-.webp", price: 130.9, shape: "Round", weight: 367.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Siux Fenix Elite 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-fenix-elite-2026", image: "https://www.padelreference.com/storage/19209/plmBLDnl8omVDf9yktGQ94MrNgzo7E-metaMS5wbmc%3D-.webp", price: 159.9, shape: "Diamond", weight: 362.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Siux Electra Elite 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-electra-elite-2026", image: "https://www.padelreference.com/storage/19194/OorKLp9u4xuxfkonF5FKSpL6Ffaa3N-metaMS5wbmc%3D-.webp", price: 159.9, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "StarVie Helion 2024", brand: "StarVie", url: "https://www.padelreference.com/en/starvie-padel-rackets/p/starvie-helion-2024", image: "https://www.padelreference.com/storage/9074/gbeNT8e0OxyRqfYY6L8Zmg73Q8n8xW-metaMzgucG5n-.webp", price: 99.90, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 7 } },
  { name: "StarVie Aquila 2025", brand: "StarVie", url: "https://www.padelreference.com/en/starvie-padel-rackets/p/starvie-aquila-2025", image: "https://www.padelreference.com/storage/12366/n5cK5rjjzlyhYoLLT3gjq3wWe1JPV0-metaMi5wbmc%3D-.webp", price: 160.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "StarVie Metheora Pro Touch 2025", brand: "StarVie", url: "https://www.padelreference.com/en/padel-rackets/p/starvie-metheora-pro-touch-2025", image: "https://www.padelreference.com/storage/14771/lsz79NK0ZxR6brt71bKR4pp4i5n4bu-metaQ29waWUgZGUgU2FucyB0aXRyZSAoMSkucG5n-.webp", price: 169.90, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 10, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "StarVie Triton Pro 2025", brand: "StarVie", url: "https://www.padelreference.com/en/starvie-padel-rackets/p/starvie-triton-pro-2025", image: "https://www.padelreference.com/storage/12392/s3l7vzCHiajgxy9D5PE9hBrdRDY0Nw-metaMi5wbmc%3D-.webp", price: 229, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 6, effect: 8, tolerance: 9 }, retired: true },
  { name: "StarVie Brava Pro 2025", brand: "StarVie", url: "https://www.padelreference.com/en/padel-rackets/p/starvie-brava-pro-2025", image: "https://www.padelreference.com/storage/12454/RCt6yn1Z8s2iaSr0KQM9W0DsLHRJ7a-metaNC5wbmc%3D-.webp", price: 159, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 9, effect: 9, tolerance: 8 }, retired: true },
  { name: "Tecnifibre Curva Power 2026", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-curva-power-2026", image: "https://www.padelreference.com/storage/25782/16CURPOW26-01.webp", price: 224.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Tecnifibre Curva Soft 2026", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-curva-soft-2026", image: "https://www.padelreference.com/storage/25778/16CURSOF26-01.webp", price: 179.9, shape: "Teardrop", weight: 358, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Tecnifibre Bomba Lite", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-bomba-lite", image: "https://www.padelreference.com/storage/23616/OKNCMVffB0objxI6dWQgjRfD7VQvyo-metaMS5wbmc%3D-.webp", price: 135.90, shape: "Diamond", weight: 345, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 7, comfort: 9, maneuverability: 9, effect: 6, tolerance: 9 } },
  { name: "Tecnifibre Bomba Max", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-bomba-max", image: "https://www.padelreference.com/storage/23597/r6ZrDBWZudILa4zP5BV0gZOXK9fxfy-metaMS5wbmc%3D-.webp", price: 215.90, shape: "Diamond", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 6, maneuverability: 7, effect: 7, tolerance: 6 } },
  { name: "Tecnifibre Wall Master 370", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/wall-master-370", image: "https://www.padelreference.com/storage/9483/7WfVvSDYTjhkKZm3VleFo7RDn7wimM-metacmFxdWV0dGUtZGUtcGFkZWwtdGVjbmlmaWJyZS13YWxsLW1hc3Rlci0yMDIzLTM3MC1mYWNlXzEyMDB4LmpwZw%3D%3D-.webp", price: 109.90, shape: "Round", weight: 370, balance: "Handle Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Dunlop FX Pro", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-fx-pro", image: "https://www.padelreference.com/storage/21733/e4UVtdWZRvG5kmzVgm2YMI7b0mO1hn-metaMS5wbmc%3D-.webp", price: 189.90, shape: "Teardrop", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Dunlop Nanomax Lite 2026", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-nanomax-lite-2026", image: "https://www.padelreference.com/storage/23786/xBwk7rqqAA5hENc1RZMCFnodXJpIjx-metacmFxdWV0dGUtZGUtcGFkZWwtZHVubG9wLW5hbm9tYXgtbGl0ZS0yMDI2LWZhY2Uud2VicA%3D%3D-.webp", price: 74.90, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 7, control: 7, comfort: 8, maneuverability: 9, effect: 6, tolerance: 8 } },
  { name: "Dunlop Nanomax Pro 2026", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-nanomax-pro-2026", image: "https://www.padelreference.com/storage/23779/lhQxsoWF8QBsSk2mIMSRJu35RvfRbv-metaUmFxdWV0dGUtZGUtcGFkZWwtRHVubG9wLU5hbm9tYXgtUHJvLTIwMjYtRmFjZS53ZWJw-.webp", price: 84.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Dunlop Galactica OS 2025", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-galactica-os-2025", image: "https://www.padelreference.com/storage/18023/beRgQbJZB42vXIchhc7KBOg3he6oyo-metaZHVubG9wLWdhbGFjdGljYS1vcy0yMDI1LmpwZw%3D%3D-.webp", price: 128.90, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 8, comfort: 7, maneuverability: 8, effect: 7, tolerance: 6 } },
  { name: "Dunlop PDL 25 Galactica Pro", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-pdl-25-galactica-pro", image: "https://www.padelreference.com/storage/13853/DF2ftDD7tTqIsYMI1o7jnJ6OyAOrkZ-metaRGVzaWduIHNhbnMgdGl0cmUtNi5wbmc%3D-.webp", price: 179.9, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 6, effect: 9, tolerance: 7 } },
  { name: "Oxdog Ultimate Court 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-ultimate-court-2026", image: "https://www.padelreference.com/storage/21452/1hkpgPuniCsz0gvAkf2sb27HdxvwKe-metaMS5wbmc%3D-.webp", price: 129.90, shape: "Diamond", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 6, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Osaka Deshi Control Green/Black", brand: "Osaka", url: "https://www.padelreference.com/en/padel-rackets/p/osaka-deshi-control-greenblack", image: "https://www.padelreference.com/storage/25056/1.webp", price: 89.90, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 6 } },
  { name: "Drop Shot Axion Attack 2.0", brand: "Drop Shot", url: "https://www.padelreference.com/en/padel-rackets/p/drop-shot-axion-attack-20", image: "https://www.padelreference.com/storage/24714/124164-pala-drop-shot-axion-attack-2-0-dp344018-1200x1200-1.jpg.webp", price: 287.90, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Drop Shot Axion Attack Soft 2026", brand: "Drop Shot", url: "https://www.padelreference.com/en/padel-rackets/p/drop-shot-axion-attack-soft-2026", image: "https://www.padelreference.com/storage/24718/Raquette-Drop-Shot-Jon-Sanz-Axion-Attack-Soft--2026--0-800x800.jpg.webp", price: 251.90, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Drop Shot Conqueror Attack 2.0 2026", brand: "Drop Shot", url: "https://www.padelreference.com/en/padel-rackets/p/drop-shot-conqueror-attack-20-2026", image: "https://www.padelreference.com/storage/24727/drop-shot-conqueror-attack-20-2026.webp", price: 280.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Drop Shot Explorer Pro Attack Soft 2026", brand: "Drop Shot", url: "https://www.padelreference.com/en/padel-rackets/p/drop-shot-explorer-pro-attack-soft-2026", image: "https://www.padelreference.com/storage/24722/124175-pala-drop-shot-explorer-pro-attack-soft-dp344009-1500x1500-vista1.jpg.webp", price: 251.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Drop Shot Explorer Pro Attack 2.0", brand: "Drop Shot", url: "https://www.padelreference.com/en/padelschlager/p/drop-shot-explorer-pro-attack-20", image: "https://www.padelreference.com/storage/24710/124174-pala-drop-shot-explorer-pro-attack-2-0-dp3440416-1500x1500-1.jpg.webp", price: 271.90, shape: "Teardrop", weight: 360, balance: "Head Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 6, maneuverability: 6, effect: 8, tolerance: 7 } },
  { name: "Joma Hyper Pro HRD", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-hyper-pro-hrd", image: "https://www.padelreference.com/storage/26303/394c09bfa887d8b98d0a055bd9d013916e9bae48_712600015_1.webp", price: 159.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 6, effect: 9, tolerance: 8 } },
  { name: "HEAD Coello Pro 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-coello-pro-2026", image: "https://www.padelreference.com/storage/22251/kgpSUg2NHnTOYp0aIIkj4NZ5LrH932-metaMS5wbmc%3D-.webp", price: 209.9, shape: "Diamond", weight: 375, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Head Radical Pro 2026", brand: "HEAD", url: "https://www.padelreference.com/en/raquettes-de-padel/p/head-radical-pro-2026", image: "https://www.padelreference.com/storage/21762/byOwd7x0pWjj9rejNTkCqceLuDQKZ8-metaMjIyMDM2IFJhZGljYWwgUHJvIDIwMjZfMiBLb3BpZS5wbmc%3D-.webp", price: 174.90, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Head Speed XTR 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-speed-xtr-2026", image: "https://www.padelreference.com/storage/25590/raquette-de-padel-head-speed-xtr-2026-face2.webp", price: 119.90, shape: "Teardrop", weight: 368, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 6, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "Adidas Metalbone Carbon 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-carbon-35-2026", image: "https://www.padelreference.com/storage/20369/siCsngEFYngAZSnXV2dRa9fOrommUZ-metabG0wM3BKNHcucG5n-.webp", price: 179.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "Adidas Arrow Hit Carbon 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-arrow-hit-carbon-2026", image: "https://www.padelreference.com/storage/22093/wgQaN0NRvwTmsSGdIzxCp81l1RhFOw-metaMDAzMDYwMDBfMDAwLndlYnA%3D-.webp", price: 190.90, shape: "Round", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Babolat Counter Viper 2026", brand: "Babolat", url: "https://www.padelreference.com/en/babolat-padel-rackets/p/babolat-counter-viper-2026-padel-racket", image: "https://www.padelreference.com/storage/22645/ds7kvpkp6EgHfHRDKf40CZDW01nV2u-metaMS5wbmc%3D-.webp", price: 214.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Babolat Air Viper 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-air-viper-2026-padel-racket", image: "https://www.padelreference.com/storage/22636/ryM8UdqMPrdi9wd0S06EhmC2e70iO5-metaMS5wbmc%3D-.webp", price: 249.9, shape: "Diamond", weight: 355, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Wilson Bela V3 2025", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-bela-v3-2025", image: "https://www.padelreference.com/storage/16664/NXVxhBaRw0QFiHchXnFd9DylqFMkDF-metad2lsc29uLWJlbGEtdjMtMjAyNS5qcGc%3D-.webp", price: 179.90, shape: "Diamond", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Wilson Defy Pro V1 2025", brand: "Wilson", url: "https://www.padelreference.com/en/raquettes-de-padel/p/wilson-defy-pro-v1-2025", image: "https://www.padelreference.com/storage/14960/hl3xHnw5bWElEDGSjMcmUXamxk33vw-metaMS53ZWJw-.webp", price: 169.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 5, effect: 9, tolerance: 7 } },
  { name: "Wilson Endure Pro V1", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-endure-pro-v1", image: "https://www.padelreference.com/storage/23577/jN77NvPAcHB38rCcHuVWgjg8WMyQ12-metaMS5wbmc%3D-.webp", price: 179.9, shape: "Round", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 7, maneuverability: 9, effect: 8, tolerance: 7 } },
  { name: "Bullpadel Vertex 05 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-2027", image: "https://www.padelreference.com/storage/26175/vertex-05.webp", price: 349.90, shape: "Diamond", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 8, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Hack 04 Hybrid 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-04-hybrid-2026", image: "https://www.padelreference.com/storage/18637/Hjs50i7l9fvp9BeQ48fVroWHufaWIp-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLUhhY2stMDQtSHlicmlkLTIwMjYtRmFjZS5wbmc%3D-.webp", price: 199.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Bullpadel Vertex 05 GEO 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/palas-de-padel/p/bullpadel-vertex-05-geo-2026", image: "https://www.padelreference.com/storage/18625/ecsNM6BcUbVuxUWipkzVN7AynGwfY8-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLVZlcnRleC0wNS1HZW8tMjAyNi1GYWNlLnBuZw%3D%3D-.webp", price: 199.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX AT10 Genius Attack 18K Alum 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-AT10-genius-attack-18K-alum-2026", image: "https://www.padelreference.com/storage/19675/HEfbXd1kaCFdovXPFYidO64R1qO7XJ-metaYXQxMC1sdXh1cnktZ2VuaXVzLWF0dGFjay0xOGstYWx1bS0yMDI2LWJ5LWFndXN0aW4tdGFwaWEtcGF0MTBnZW5pdXNhd.webp", price: 229.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "NOX VK10 Ventus Control 12K 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-vk10-ventus-control-12k-2026", image: "https://www.padelreference.com/storage/19727/qKgVFvN2Kfp1czXsULqIJdAX3HVvfO-metacmFxdWV0dGUtZGUtcGFkZWwtTm94LVZLMTAtQ29udHJvbGUteHRyZW1lLWZhY2Uud2VicA%3D%3D-.webp", price: 219.90, shape: "Round", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Siux Trilogy Pro Black FOG 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-trilogy-pro-black-fog-2026", image: "https://www.padelreference.com/storage/20737/g5ixFwd9yi7aaGpgVlb4Fn46Rqxx2o-metacmFxdWV0dGUtZGUtcGFkZWwtc2l1eC10cmlsb2d5LXByby02LW5vaXItMjAyNi1GQUNFLnBuZy53ZWJw-.webp", price: 174.9, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Siux Pegasus Elite 4 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-pegasus-elite-4-2026", image: "https://www.padelreference.com/storage/20954/us4C5vDpiies0db12qb9YDLuCzovrM-metaUmFxdWV0dGUtZGUtcGFkZWwtU2l1eC1QZWdhc3VzLUVsaXRlLTQtMjAyNi1GYWNlLnBuZy53ZWJw-.webp", price: 159.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 7, tolerance: 9 } },
  { name: "Varlion Bourne Summum Carbon Black 2024", brand: "Varlion", url: "https://www.padelreference.com/en/padel-rackets/p/varlion-bourne-summum-carbon-black-24", image: "https://www.padelreference.com/storage/9269/2RLuHjvwJG8VuVZsfD5mqCesIvKkec-metaQm91cm5lIENCIFN1bW11bSAxLmpwZWc%3D-.webp", price: 214.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 6, effect: 6, tolerance: 7 } },
  { name: "Varlion LW Summum Carbon Black", brand: "Varlion", url: "https://www.padelreference.com/en/padel-rackets/p/lw-summum-carbon-black", image: "https://www.padelreference.com/storage/9263/PYmRivuoTS2rV42uDmYPMUOSkeXWQy-metaTFcgU3VtbXVtIENCIC5qcGVn-.webp", price: 159.9, shape: "Round", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 6, control: 8, comfort: 9, maneuverability: 10, effect: 7, tolerance: 9 } },
  { name: "Varlion Bourne Hexagon 8.8", brand: "Varlion", url: "https://www.padelreference.com/en/padel-rackets/p/bourne-hexagon-88", image: "https://www.padelreference.com/storage/9253/DROFQwlMNshdM6b9XkspfetPQXt96E-metaVmFybGlvbiBCb3VybmUgLmpwZWc%3D-.webp", price: 79.9, shape: "Diamond", weight: 345, balance: "Head Heavy", feel: "Stiff / Power", level: "Beginner", ratings: { power: 6, control: 6, comfort: 8, maneuverability: 8, effect: 5, tolerance: 7 } },
  { name: "Varlion Maxima Summum Prisma Soft", brand: "Varlion", url: "https://www.padelreference.com/en/padelschlager/p/varlion-maxima-summum-prisma-soft-2", image: "https://www.padelreference.com/storage/9306/sxMm4H5AUvVifXyLSRn89TunoEbnoh-metaTWF4aW1hLmpwZWc%3D-.webp", price: 169.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "Black Crown Patron Xtrem 2025", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-patron-xtrem-2025", image: "https://www.padelreference.com/storage/16113/fHhpUEo5NFXi0GZOgtmXQv2UxH8niU-metaMS53ZWJw-.webp", price: 233.99, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 9, tolerance: 7 } },
  { name: "Black Crown Special Invictus 2025", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-special-invictus-2025", image: "https://www.padelreference.com/storage/16063/WZOnYbsdiGU2j1MABWPA3qP68jSz7k-metacmFxdWV0dGUtZGUtcGFkZWwtYmxhY2stY3Jvd24tc3BlY2lhbC1pbnZpY3R1cy0yMDI1LndlYnA%3D-.webp", price: 237.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 7, control: 7, comfort: 8, maneuverability: 7, effect: 9, tolerance: 6 } },
  { name: "Black Crown Piton 4.0 2025", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-piton-40-2025", image: "https://www.padelreference.com/storage/15964/B96Jz3KwZddkDaRSEugJYPoQj61M3T-metaUmFxdWV0dGUtZGUtcGFkZWwtQmxhY2stQ3Jvd24tUGl0b24tNC4wLUZhY2VfMTIwMHgud2VicA%3D%3D-.webp", price: 99.9, shape: "Round", weight: 370, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 5, control: 8, comfort: 7, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "Black Crown Piton Epic Energy 2025", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-piton-epic-energy-2025", image: "https://www.padelreference.com/storage/15857/s22cTMOzT0LKNcc2OXaWZYbryrCujC-metaMS53ZWJw-.webp", price: 314.9, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Joma Tournament Pro 2.0", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-tournament-pro-20", image: "https://www.padelreference.com/storage/16153/QhTWuQL8HXBamrzVEENIdJur3EP5Ab-metaMS5qcGc%3D-.webp", price: 238.50, shape: "Teardrop", weight: 355, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 6, tolerance: 7 }, retired: true },
  { name: "Joma Tournament Pro Juani Mieres", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-tournament-pro-juani-mieres", image: "https://www.padelreference.com/storage/11062/epx5iY0HkIyEqEvzGhJ60qGEXKd3Pd-metaam9tYS1yYXF1ZXR0ZS1kZS1wYWRlbC1wb3VyLWZlbW1lLXRvdXJuYW1lbnQtanVhbmktbWllcmVzLndlYnA%3D-.webp", price: 169.90, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Joma Tournament Pro Black/Red", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-tournament-pro-black-red", image: "https://www.padelreference.com/storage/11060/44RriDe6EroSOU2g70SoWL9rEWiUU8-metaam9tYS10b3VybmFtZW50LXByby1ub2lyLXJvdWdlLTIwMjQuanBn-.webp", price: 109.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Joma Tournament Pro Yellow Black 2024", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-tournament-pro-yellow-black-2024", image: "https://www.padelreference.com/storage/9669/ED76HXkfEtYxEiuD1FMNKYWQXq5lKJ-metaam9tYS10b3VybmFtZW50LXByby15ZWxsb3ctYmxhY2stMjAyNCAoMSkuanBn-.webp", price: 149.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Joma Slam Soft 2.0", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-slam-soft-20", image: "https://www.padelreference.com/storage/16117/FPowuAvJuN5KLU5CKvdVfWay5zLXAg-metaMS5qcGc%3D-.webp", price: 99.00, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 5, tolerance: 7 } },
  { name: "Joma Slam Pro 2.0 Black/Turquoise", brand: "Joma", url: "https://www.padelreference.com/en/padelracketar/p/joma-slam-pro-20-black-and-turquoise", image: "https://www.padelreference.com/storage/15647/2gxqKw9PEuLW0kqQFcr1e8h10O1hp4-metacGFsYS1qb21hLXNsYW0tcHJvLTItMC1uZWdyby10dXJxdWVzYS0yMDI1LTEtMTEwMHgxMTAwLmpwZw%3D%3D-.webp", price: 166.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Joma Slam Pro White Gold 2024", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-slam-pro-white-gold-2024", image: "https://www.padelreference.com/storage/15595/RtURWjb9j8BHz0CBusEyUwg8vCjp3s-metaam9tYS1zbGFtLXByby1hMS1ibGFuYy1vci0yMDI0LmpwZw%3D%3D-.webp", price: 126.90, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Joma Slam Pro Black/Silver", brand: "Joma", url: "https://www.padelreference.com/en/raquette-de-padel-joma/p/joma-slam-pro-black-silver", image: "https://www.padelreference.com/storage/11027/Rfm9whqe9m6GqGR7SdONMTr6U9m0rK-metaam9tYS1zbGFtLXByby1ub2lyLWFyZ2VudC0yMDI0LmpwZw%3D%3D-.webp", price: 99.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 6, comfort: 7, maneuverability: 6, effect: 5, tolerance: 8 } },
  { name: "Joma Slam Anthracite Green", brand: "Joma", url: "https://www.padelreference.com/en/raquette-de-padel-joma/p/joma-slam-anthracite-green", image: "https://www.padelreference.com/storage/9676/NKYxDiKQe3xBRCOOuzCCdJ46oFRGCY-metaam9tYS1zbGFtLXZlcnQtYW50aHJhY2l0ZS0yMDIzICgzKS5qcGc%3D-.webp", price: 94.90, shape: "Teardrop", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 9, maneuverability: 7, effect: 5, tolerance: 8 } },
  { name: "Joma Gold Pro Black Gold", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-gold-pro-black-gold", image: "https://www.padelreference.com/storage/15641/cCtUGHqPJQHxjzzQg4tfS3mDhZLSbP-metacGFsYS1qb21hLWdvbGQtcHJvLTItMC1uZWdyby1hbWFyaWxsby0yMDI1LTEwMDB4MTAwMC5qcGc%3D-.webp", price: 149.90, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "Joma Gold Pro Yellow Fluor", brand: "Joma", url: "https://www.padelreference.com/en/raquettes-de-padel/p/joma-gold-pro-yellow-fluor", image: "https://www.padelreference.com/storage/9659/nWYhc1rGEgK8mZAp59DOvpq0PFEAJo-metaam9tYS1nb2xkLXByby1ibGFjay15ZWxsb3ctZmx1b3ItMjAyNC5qcGc%3D-.webp", price: 149.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 6 } },
  { name: "Joma Gold Pro Green/Yellow", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-gold-pro-green-and-yellow", image: "https://www.padelreference.com/storage/9657/ctFrehNA5qLUP6cMUc1i1tFzsWq9nC-metaam9tYS1nb2xkLXByby1ncmVlbi15ZWxsb3ctMjAyNC5qcGc%3D-.webp", price: 139.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 6, effect: 8, tolerance: 6 } },
  { name: "Joma Gold Pro Black/Gray", brand: "Joma", url: "https://www.padelreference.com/en/padel-rackets/p/joma-gold-pro-black", image: "https://www.padelreference.com/storage/9623/Pv8kw2nyp1JwBXjhKAE4ghyKDvjo9a-metaSm9tYSBHb2xkIFByby0yLTIucG5nMS5wbmc%3D-.webp", price: 149.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 6, effect: 8, tolerance: 6 } },
  { name: "Royal Padel 760 Carrera 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-760-carrera-2023", image: "https://www.padelreference.com/storage/6235/raquette-royal-padel-760-carrera-2023.webp", price: 109.90, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "Royal Padel 760 Carrera Woman 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-rp-760-carrera-woman-2023", image: "https://www.padelreference.com/storage/6234/u.webp", price: 109.90, shape: "Round", weight: 367.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 5, tolerance: 8 } },
  { name: "Royal Padel 771 EFE", brand: "Royal Padel", url: "https://www.padelreference.com/en/palas-de-padel/p/royal-padel-771-efe", image: "https://www.padelreference.com/storage/6229/raquette-royal-padel-771-efe.webp", price: 119.90, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 6, comfort: 8, maneuverability: 7, effect: 5, tolerance: 6 } },
  { name: "Royal Padel 850 Pure 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-850-pure-2023", image: "https://www.padelreference.com/storage/6226/raquette-royal-padel-850-pure-2023.webp", price: 119.90, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 7, maneuverability: 6, effect: 9, tolerance: 6 } },
  { name: "Royal Padel 850 Pure Woman 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/padelschlager/p/royal-padel-850-pure-woman-2023", image: "https://www.padelreference.com/storage/6223/raquette-de-padel-royal-padel-850-pure-woman-2023.webp", price: 119.90, shape: "Diamond", weight: 357.5, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 5, comfort: 8, maneuverability: 7, effect: 9, tolerance: 6 } },
  { name: "Royal Padel Cross Pro 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-cross-pro-2023", image: "https://www.padelreference.com/storage/6220/raquette-royal-padel-cross-pro-2023.webp", price: 260.90, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 7, effect: 5, tolerance: 7 } },
  { name: "Royal Padel Whip Extreme 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-whip-extreme-2024", image: "https://www.padelreference.com/storage/6217/raquette-royal-padel-whip-extreme-2024.webp", price: 201.90, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Royal Padel 34 Aniversario Poly 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-34-aniversario-poly-2024", image: "https://www.padelreference.com/storage/6214/raquette-royal-padel-34-aniversario-poly-2024.webp", price: 271.90, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Royal Padel 34 Aniversario Light Woman 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-34-aniversario-light-woman-2024", image: "https://www.padelreference.com/storage/6209/raquette-royal-padel-34-aniversario-light-woman-2024.webp", price: 209.90, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 6, effect: 9, tolerance: 7 } },
  { name: "Royal Padel R Ace 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-r-ace-2024", image: "https://www.padelreference.com/storage/6201/raquette-royal-padel-r-ace-2024.webp", price: 297.90, shape: "Diamond", weight: 362.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 6, comfort: 7, maneuverability: 6, effect: 9, tolerance: 6 } },
  { name: "Royal Padel M27 LTD 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-m27-ltd-2024", image: "https://www.padelreference.com/storage/6193/raquette-royal-padel-m27-ltd-2024.webp", price: 239.90, shape: "Round", weight: 367.5, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Royal Padel M27 Control-X 2023", brand: "Royal Padel", url: "https://www.padelreference.com/en/royal-padel-padel-rackets/p/royal-padel-m27-control-x-2023", image: "https://www.padelreference.com/storage/6178/raquette-royal-padel-m27-control-x-2023.webp", price: 299.90, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Royal Padel RP 24 Whip Polietileno 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-rp-24-whip-polietileno-2024", image: "https://www.padelreference.com/storage/6174/raquette-royal-padel-rp-24-whip-polietileno-2024.webp", price: 179.90, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 9, maneuverability: 7, effect: 9, tolerance: 9 } },
  { name: "Royal Padel 4.0 Oxide Mexico WPT", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-40-oxide-mexico-wpt", image: "https://www.padelreference.com/storage/6240/raquette-royal-padel-40-oxide-mexico-wpt.webp", price: 229.90, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 6 } },
  { name: "Adidas Metalbone HRD+ 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-hrd-2026", image: "https://www.padelreference.com/storage/20343/xgGcdrKKfQTZaFVCpgiF8bwHse7KNL-metaOGFESTN5SWcucG5n-.webp", price: 221.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Adidas Metalbone CTRL 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-ctrl-35-2026", image: "https://www.padelreference.com/storage/20354/UXyv6AZogZAmYI4HoeXyemYxvAlxDs-metaOHZSODFmVmcucG5n-.webp", price: 259.90, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 7, comfort: 7, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Adidas Metalbone Team 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/adidas-padel-rackets/p/adidas-metalbone-team-35-2026", image: "https://www.padelreference.com/storage/20395/ONU8FWoDajSfj8XesWcks6lmVbe42w-metadlRCR1U3WUEucG5n-.webp", price: 149.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Adidas Cross It Carbon 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-carbon-2026", image: "https://www.padelreference.com/storage/20582/VzbYAMKBcoRVJnQUEmh9GziPr5wKyT-metaUFpjRHd5SncucG5n-.webp", price: 161.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Adidas Arrow Hit Attack 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-arrow-hit-attack-2026", image: "https://www.padelreference.com/storage/22077/uKzyU39yf0sfleVVwgF6XtyzUFhYsU-metacmFxdWV0dGUtcGFkZWwtYWRpZGFzLWFycm93LWhpdC1hdHRhY2stMjAyNi1jb3RlLndlYnA%3D-.webp", price: 236.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Adidas RX Series 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-rx-series-2026", image: "https://www.padelreference.com/storage/21320/rTLwNN8UNzSTE2LejJjnfQgJSbVS9Z-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLVJYLVNlcmllcy0yMDI2LUZhY2UucG5nLndlYnA%3D-.webp", price: 85.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 7, comfort: 9, maneuverability: 8, effect: 5, tolerance: 6 } },
  { name: "Adidas Drive Light 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-drive-light-35-2026", image: "https://www.padelreference.com/storage/21339/BCw6OqbvNXz8WuqDDzqi6iCUWPjB9k-metaQ2FwdHVyZSBk4oCZw6ljcmFuIDIwMjUtMTItMDIgw6AgMTMuMDUuMjcucG5n-.webp", price: 71.90, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 7, comfort: 6, maneuverability: 9, effect: 5, tolerance: 6 } },
  { name: "Babolat Viper Juan Lebron 3.0 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-viper-juan-lebron-2026", image: "https://www.padelreference.com/storage/21006/JlZ1I40M9sQmB6utZT6mf6Ik4arzN6-metaMS5wbmc%3D-.webp", price: 239.9, shape: "Diamond", weight: 372.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 6, effect: 9, tolerance: 7 } },
  { name: "Babolat Technical Viper Soft 3.0", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-technical-viper-soft-30", image: "https://www.padelreference.com/storage/22810/ubOqSSmkcIWmi3udcG2dwp3nYfttbp-metaMS5wbmc%3D-.webp", price: 169.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Babolat Air Vertuo 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-air-vertuo-2026-padel-racket", image: "https://www.padelreference.com/storage/22677/1xdYI3fuey8hXyMwkFedJXU1NmayQj-metaMS5wbmc%3D-.webp", price: 119.90, shape: "Teardrop", weight: 345, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 7, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Babolat Counter Vertuo 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-counter-vertuo-2026-padel-racket", image: "https://www.padelreference.com/storage/22687/kfxEM1mUblg5OQ69xkGz3pCyD04q0w-metaMS5wbmc%3D-.webp", price: 161.90, shape: "Round", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Babolat Stima Spirit", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-stima-spirit", image: "https://www.padelreference.com/storage/5449/raquette-babolat-stima-spirit.webp", price: 123.90, shape: "Round", weight: 320, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 5, control: 7, comfort: 8, maneuverability: 10, effect: 7, tolerance: 9 }, retired: true },
  { name: "Babolat Dyna Energy", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-dyna-energy", image: "https://www.padelreference.com/storage/5438/raquette-babolat-dyna-energy-.webp", price: 170.90, shape: "Teardrop", weight: 320, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 6, control: 8, comfort: 7, maneuverability: 10, effect: 7, tolerance: 8 } },
  { name: "Bullpadel Hack 05 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-05-2027", image: "https://www.padelreference.com/storage/26163/hack-05.webp", price: 349.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 7, effect: 9, tolerance: 6 } },
  { name: "Bullpadel Hack 05 Hybrid 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-05-hybrid-2027", image: "https://www.padelreference.com/storage/26169/hack-hybrid.webp", price: 349.90, shape: "Teardrop", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 10, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Xplo 02 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-xplo-02-2027", image: "https://www.padelreference.com/storage/26221/raquette-de-padel-Bullpadel-xplo-02-2027-face1_36f9a623-9f36-41a9-828a-87012a1474d7.webp", price: 318.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Bullpadel Neuron 02 Edge 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-neuron-02-edge-2027", image: "https://www.padelreference.com/storage/26199/raquette-de-padel-Bullpadel-neuron-edge-02-2027-face1.webp", price: 339.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 10, comfort: 7, maneuverability: 9, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Wonder 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullapdel-wonder-2027", image: "https://www.padelreference.com/storage/26232/raquette-de-padel-Bullpadel-wonder-2027-face.webp", price: 284.90, shape: "Teardrop", weight: 357, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Bullpadel Elite 02 Woman 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-elite-02-woman-2027", image: "https://www.padelreference.com/storage/26238/raquette-de-padel-Bullpadel-elite-2027-face_6d3620ac-21fe-4d07-bf24-d106287ff647.webp", price: 249.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Bullpadel Ionic Power 26", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-ionic-power-26", image: "https://www.padelreference.com/storage/20512/z2ZcWw79xr74QZztK3AaNHwpwwTei2-metadW5uYW1lZCAoMykuanBn-.webp", price: 139.90, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 5, comfort: 7, maneuverability: 6, effect: 7, tolerance: 8 } },
  { name: "Bullpadel Vertex Advance 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-advance-2026", image: "https://www.padelreference.com/storage/22373/ddY2zmnAER5hSvAcj8UNLdJ27zjtUH-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLVZlcnRleC1BZHZhbmNlLTIwMjYtRmFjZS53ZWJw-.webp", price: 110.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Bullpadel Hack 02 Advance 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-02-advance-2026", image: "https://www.padelreference.com/storage/22367/xbcOf9jbxbX6OLdShpcRpWQ9lhy7ao-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLUhhY2stMDItQWR2YW5jZS0yMDI2LUZhY2Uud2VicA%3D%3D-.webp", price: 109.90, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "HEAD Extreme Motion 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-extreme-motion-2026", image: "https://www.padelreference.com/storage/26341/Raquette-de-padel-Head-Extreme-Motion-2026-Face_301ed7c7-7a6b-4643-a226-64867109cab3.webp", price: 215.9, shape: "Diamond", weight: 362.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "HEAD Extreme XTR 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-extreme-xtr-2026", image: "https://www.padelreference.com/storage/25600/raquette-de-padel-head-extreme-xtr-2026-face2.webp", price: 119.90, shape: "Diamond", weight: 368, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 6, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "HEAD Coello Team 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-coello-team-2026", image: "https://www.padelreference.com/storage/22260/ioncCgSenppyBT8Aiad5rlghmeVVhp-metaMS5wbmc%3D-.webp", price: 128.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 9, maneuverability: 6, effect: 6, tolerance: 7 } },
  { name: "HEAD Cyber 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-cyber-2026", image: "https://www.padelreference.com/storage/25603/raquette-de-padel-head-cyber-2026-face.webp", price: 89.90, shape: "Teardrop", weight: 363, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "HEAD Master 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-master-2026", image: "https://www.padelreference.com/storage/25596/raquette-de-padel-head-master-2026-face.webp", price: 179.90, shape: "Round", weight: 363, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 6, control: 8, comfort: 8, maneuverability: 9, effect: 6, tolerance: 9 } },
  { name: "HEAD Radical Team 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-radical-team-2026", image: "https://www.padelreference.com/storage/21784/YfdC4gDQI5Q3ndMRDiYxGqHG0krllO-metaMjIyMDU2IFJhZGljYWwgVGVhbSAyMDI2XzIgS29waWUucG5n-.webp", price: 113.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 6, control: 9, comfort: 9, maneuverability: 9, effect: 6, tolerance: 9 } },
  { name: "HEAD Speed Pro 2025", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-speed-pro-2025", image: "https://www.padelreference.com/storage/11890/0JX1bs7sym1HisrDW6L936wWMddFIp-metaMjIxMDY1X1NwZWVkIFBybyAyMDI1XzJfMS5wbmc%3D-.webp", price: 159.90, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "NOX AT10 Genius Attack 12K Alum Xtrem 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-AT10-genius-attack-12K-alum-xtrem-2026", image: "https://www.padelreference.com/storage/19681/sZiffadOXkWrxtU7L1loaFyvd0mTZK-metaNS5qcGc%3D-.webp", price: 223.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "NOX AT10 Luxury Genius 18K Alum 2026 by Agustín Tapia", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-AT10-genius-18K-alum-2026", image: "https://www.padelreference.com/storage/19692/VoiCYIanDQmVzK6YJC1oT2yp07FaPa-metaQVQxMCBMdXh1cnkgR2VuaXVzIDE4SyBBbHVtIDIwMjYgYnkgQWd1c3TDrW4gVGFwaWE0LmpwZw%3D%3D-.webp", price: 269.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 10, comfort: 7, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "NOX EA10 Ventus Hybrid 12K Xtrem 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-EA10-ventus-hybrid-12K-xtrem-2026", image: "https://www.padelreference.com/storage/19739/UAwcl8IL7dTpU3ha5JHiCAjBGDJohR-metaZWExMC12ZW50dXMtaHlicmlkLTEyay14dHJlbS1ieS1lZHUtYWxvbnNvLXBlYTEwdmVudHVzaDEyMjYtODQzNTc3ODkwM.webp", price: 213.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "NOX NextGen Pro Attack 12K NFA Series 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-nextgen-pro-attack-12k-nfa-series-2026", image: "https://www.padelreference.com/storage/25306/nextgen-pro-attack-12k-nfa-series-palas-pnfangat1226nox-3380371.webp", price: 199.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 9, control: 7, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "NOX NextGen Pro Hybrid 12K NFA Series 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-nextgen-pro-hybrid-12k-nfa-series-2026", image: "https://www.padelreference.com/storage/25301/nextgen-pro-hybrid-12k-nfa-series-palas-pnfanghy1226nox-5304296.webp", price: 199.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "NOX Equation Hard 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-equation-hard-2026", image: "https://www.padelreference.com/storage/19908/uJKnGIw1kDaz33TjAJ85EwaNBZwNF8-metaZXF1YXRpb24taGFyZC1hZHZhbmNlZC1wZXF1aGFkdjI2LTg0MzU3Nzg5MDI3NDQtNzE0MzIzMC53ZWJw-.webp", price: 109.90, shape: "Round", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 7, tolerance: 6 }, retired: true },
  { name: "NOX X-ZERO Red", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-Xzero-red-2026", image: "https://www.padelreference.com/storage/19547/dyFvToJtMGD23d7Dcmq2ONiBXAI0vc-metaTk9YWC1aRVJPUmVkMjAyNl9QYWxhXzFfZmE5NzBlN2YtYTAzZC00N2E2LTlhZTQtNjkwMWRiYjM3ZDdiXzk2MHg5NjBfY.webp", price: 64.90, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 9, comfort: 8, maneuverability: 9, effect: 6, tolerance: 9 } },
  { name: "Siux Diablo Elite 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-diablo-elite-2026", image: "https://www.padelreference.com/storage/20813/H47iFmd3rfIib0C8JoYMoYATWeU37s-metaMS5wbmc%3D-.webp", price: 169.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 10, comfort: 7, maneuverability: 6, effect: 5, tolerance: 8 } },
  { name: "Siux Electra Stupa Pro 2026 Black", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-electra-stupa-pro-2026-shadow-red", image: "https://www.padelreference.com/storage/19052/EdAVlYGySGHBBbDj6cesCcvbN5uAn1-metaMS5wbmc%3D-.webp", price: 189.9, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Siux Fenix Pro 2026 Black", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-fenix-pro-2026-black", image: "https://www.padelreference.com/storage/19076/OiNMyIE3M6aGolUS9GiT1U7rdyCmBu-metaMS5wbmc%3D-.webp", price: 199.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Siux Pegasus Pro 2026 Storm Grey", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-pegasus-pro-2026-storm-grey", image: "https://www.padelreference.com/storage/19169/btcFuzHTxlcwCqYoBHQwggm9QqOEk2-metaMS5wbmc%3D-.webp", price: 199.90, shape: "Teardrop", weight: 362.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Siux Valkiria Elite 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-valkiria-elite-2026", image: "https://www.padelreference.com/storage/19182/H5hQhPrWZb1wXGuARWmCaDkITUwSXk-metaMS5wbmc%3D-.webp", price: 169.90, shape: "Round", weight: 350, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 5, tolerance: 7 } },
  { name: "Siux Beat Play Hybrid 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-beat-play-hybrid-2026", image: "https://www.padelreference.com/storage/19224/UmhuZzz91GN4iuPkiq0jYPU2EoERid-metaYmVhdCBoeWJyaWQucG5n-.webp", price: 54.90, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 6, comfort: 8, maneuverability: 7, effect: 5, tolerance: 8 } },
  { name: "StarVie Astrum Pro 2025", brand: "StarVie", url: "https://www.padelreference.com/en/padel-rackets/p/starvie-astrum-pro-2025", image: "https://www.padelreference.com/storage/14653/IlSUWqBRzzrdngiEmFCcKLs0AQ4Ta5-metaQ29waWUgZGUgU2FucyB0aXRyZS5wbmc%3D-.webp", price: 249.90, shape: "Round", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "StarVie Basalto 2025", brand: "StarVie", url: "https://www.padelreference.com/en/starvie-padel-rackets/p/starvie-basalto-2025", image: "https://www.padelreference.com/storage/12451/VcOCrsC5objiiUWIpWurVuOybYppb9-metaNS5wbmc%3D-.webp", price: 179.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 }, retired: true },
  { name: "StarVie Dronos Galaxy 2.0 Speed", brand: "StarVie", url: "https://www.padelreference.com/en/padel-rackets/p/starvie-dronos-galaxy-20-speed-2023", image: "https://www.padelreference.com/storage/5164/raquette-starvie-dronos-galaxy-20-speed-2023.webp", price: 159.90, shape: "Teardrop", weight: 372.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 6, effect: 7, tolerance: 7 } },
  { name: "Dunlop FX Hybrid", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-fx-hybrid", image: "https://www.padelreference.com/storage/25516/1.webp", price: 219.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Dunlop FX Lite", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-fx-lite", image: "https://www.padelreference.com/storage/21928/S41Mf2IiOuNUJXqxGJey60bI5sPkJ1-metaMS5wbmc%3D-.webp", price: 169.90, shape: "Diamond", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 9, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Dunlop FX Start", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-fx-start", image: "https://www.padelreference.com/storage/21970/bWgu2RRzgrdvILAZoe2IEjemzodZb3-metaUmFxdWV0dGUtZGUtcGFkZWwtRHVubG9wLUZYLVN0YXJ0LTIwMjYtRmFjZS5wbmcud2VicA%3D%3D-.webp", price: 79.90, shape: "Teardrop", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Dunlop Megamax Silver 2026", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-megamax-silver-2026", image: "https://www.padelreference.com/storage/23772/zj0hDKhMIl0cRqL6gFrTQ55bnFwQBS-metaUmFxdWV0dGUtZGUtcGFkZWwtRHVubG9wLU1lZ2FtYXgtU2lsdmVyLTIwMjYtRmFjZS53ZWJw-.webp", price: 59.90, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 7, comfort: 9, maneuverability: 9, effect: 6, tolerance: 8 } },
  { name: "Dunlop Tristorm Lite 2025", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-tristorm-lite-2025", image: "https://www.padelreference.com/storage/22058/a95vMKukv0rCHyHpBGZlx3danmjuG1-metaUmFxdWV0dGUtZGUtcGFkZWwtRHVubG9wLVRyaXN0b3JtLUxpdGUtMjAyNS1GYWNlLnBuZy53ZWJw-.webp", price: 94.90, shape: "Diamond", weight: 350, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Tecnifibre Bomba Soft", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-bomba-soft", image: "https://www.padelreference.com/storage/23610/dB6YDj8jPxteonIbKcyyU5pSVidTbs-metaMS5wbmc%3D-.webp", price: 159.90, shape: "Diamond", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 9, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Tecnifibre Bomba Speed", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-bomba-speed", image: "https://www.padelreference.com/storage/23603/0ncRuhdUfeBcfILJE8anjjVWDAicj7-metaMS5wbmc%3D-.webp", price: 191.90, shape: "Diamond", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 7, tolerance: 7 } },
  { name: "Tecnifibre Curva Speed 2026", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-curva-speed-2026", image: "https://www.padelreference.com/storage/25787/16CURSPE26-01_BD.webp", price: 183.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Tecnifibre Curva Team 2025", brand: "Tecnifibre", url: "https://www.padelreference.com/en/padel-rackets/p/tecnifibre-curva-team-2025", image: "https://www.padelreference.com/storage/17384/HEu3brMLX0VO6KC7WUGCtWj2VEghO7-metaNC5wbmc%3D-.webp", price: 135.90, shape: "Teardrop", weight: 340, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 5, control: 8, comfort: 9, maneuverability: 7, effect: 5, tolerance: 7 } },
  { name: "Tecnifibre Wall Breaker 360", brand: "Tecnifibre", url: "https://www.padelreference.com/en/tecnifibre-padel-rackets/p/tecnifibre-wall-breaker-360", image: "https://www.padelreference.com/storage/5542/raquette-tecnifibre-wall-breaker-360.webp", price: 79.90, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Oxdog Ultimate Pro 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-ultimate-pro-2026", image: "https://www.padelreference.com/storage/21391/9D0DCUPy852fADNhjLUxbo8Mm9IXPZ-metaMS5wbmc%3D-.webp", price: 329.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Oxdog Hyper Pro 2.0 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-hyper-pro-2-2026", image: "https://www.padelreference.com/storage/21521/faf0wr6REadELYOByCi2zb2X6u7rXr-metaMS5wbmc%3D-.webp", price: 309.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Oxdog Hyper Tour X 2.0 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-hyper-tour-2-2026", image: "https://www.padelreference.com/storage/21570/3QiC0AoSfZEKQ8Nnt0Oxy44qzgVMnn-metaMS5wbmc%3D-.webp", price: 249.90, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 8, effect: 9, tolerance: 9 } },
  { name: "Oxdog Pure Pro+ 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-pure-pro-2026", image: "https://www.padelreference.com/storage/21583/njg0grHIGGSZGcfM1ImaWyc5qNNsHU-metaMS5wbmc%3D-.webp", price: 299.90, shape: "Teardrop", weight: 370, balance: "Head Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Oxdog Sense Pro 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-sense-pro-2026", image: "https://www.padelreference.com/storage/21473/xUwFhrxSDD7Lac7RJeNnT0OxgRnlfz-metaMS5wbmc%3D-.webp", price: 224.90, shape: "Round", weight: 363, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 9, control: 10, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Osaka Pro Tour LTD Power 2026", brand: "Osaka", url: "https://www.padelreference.com/en/padel-rackets/p/osaka-pro-tour-ltd-power-2026", image: "https://www.padelreference.com/storage/25213/raquette-osaka-pro-tour-ltd-power-2026.webp", price: 239.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 6, effect: 7, tolerance: 7 } },
  { name: "Osaka Vision Pro Control", brand: "Osaka", url: "https://www.padelreference.com/en/padel-rackets/p/osaka-vision-pro-control-padel-racket", image: "https://www.padelreference.com/storage/23732/gnyHuMrjA25HMOoa8Bdoxb06AziqTZ-metaUmFxdWV0dGUtZGUtcGFkZWwtT3Nha2EtVmlzaW9uLVByby1Db250cm9sLTIwMjYtRmFjZS53ZWJw-.webp", price: 169.9, shape: "Round", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Osaka Vision Pro Power", brand: "Osaka", url: "https://www.padelreference.com/en/padel-rackets/p/osaka-vision-pro-power-padel-racket", image: "https://www.padelreference.com/storage/23730/OHgB1xei0vgbbfjsXY9W8TqgMJmrvX-metaUmFxdWV0dGUtZGUtcGFkZWwtT3Nha2EtVmlzaW9uLVByby1Qb3dlci0yMDI2LUZhY2Uud2VicA%3D%3D-.webp", price: 199.90, shape: "Teardrop", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Black Crown Hurricane Pro 3.0", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-hurricane-pro-30-padel-racket", image: "https://www.padelreference.com/storage/16083/zyfvVlZ5yDAWbqKx0K7LjyLYvJCs7K-metaUmFxdWV0dGUtZGUtcGFkZWwtQmxhY2stQ3Jvd24tSHVycmljYW5lLVByby0zLjAtRmFjZV8xMjAweC53ZWJw-.webp", price: 199.90, shape: "Round", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Black Crown Piton 13 2025", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-piton-13-2025", image: "https://www.padelreference.com/storage/16075/VT9HbId0HsifyOqdPEqE9DqAG7hacv-metaUmFxdWV0dGUtZGUtcGFkZWwtQmxhY2stQ3Jvd24tUGl0b24tMTMtMjAyNS1GYWNlXzEyMDB4LndlYnA%3D-.webp", price: 199.90, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 6, control: 7, comfort: 5, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Black Crown Special Power", brand: "Black Crown", url: "https://www.padelreference.com/en/padel-rackets/p/black-crown-special-power", image: "https://www.padelreference.com/storage/4651/raquette-black-crown-special-power.webp", price: 80.90, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 9, tolerance: 7 }, retired: true },
  { name: "Royal Padel 130 Factor", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-130-factor", image: "https://www.padelreference.com/storage/6237/raquette-royal-padel-130-factor.webp", price: 99.90, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 4, control: 6, comfort: 9, maneuverability: 8, effect: 5, tolerance: 9 } },
  { name: "Royal Padel M27 R Control 2024", brand: "Royal Padel", url: "https://www.padelreference.com/en/padel-rackets/p/royal-padel-m27-r-control-2024", image: "https://www.padelreference.com/storage/6182/raquette-royal-padel-r-control-2024.webp", price: 239.90, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Lok Maxx Hype Gen 2 Mike Yanguas 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-maxx-hype-gen-2-mike-yanguas-2026", image: "https://www.padelreference.com/storage/23438/4gvpLx8RSNlaytKNMjKoE2fJR9R4XV-metaUmFxdWV0dGUtZGUtcGFkZWwtTG9rLU1heHgtSHlwZS1HZW4tMi0yMDI2LUZhY2Uud2VicA%3D%3D-.webp", price: 194.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 8, maneuverability: 6, effect: 9, tolerance: 8 }, retired: true },
  { name: "Lok CARB-ON Hype Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-carb-on-hype-gen-2-2026", image: "https://www.padelreference.com/storage/23445/eVn4hpSagifoS0rjoGKVv7ey5ml3Yd-metacmFxdWV0dGUtZGUtcGFkZWwtbG9rLWNhcmJvbi1oeXBlLWdlbi0yLTIwMjYtZmFjZS53ZWJw-.webp", price: 189.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Lok Easy Flow Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-easy-flow-gen-2-2026", image: "https://www.padelreference.com/storage/23428/j1olDhcaOLq9cm6a0XWogpMuukVeZm-metacmFxdWV0dGUtZGUtcGFkZWwtbG9rLWVhc3ktZmxvdy1nZW4tMi0yMDI2LWZhY2Uud2VicA%3D%3D-.webp", price: 119.90, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 9 } },
  { name: "Lok Jungle 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-jungle-2026", image: "https://www.padelreference.com/storage/23405/qvH5D1GzD5cKJ9Ws5MAV6ZtWUq1444-metacmFxdWV0dGUtZGUtcGFkZWwtTG9rLUp1bmdsZS1GYWNlLndlYnA%3D-.webp", price: 209.90, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 9 }, retired: true },
  { name: "Lok BE Hype Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-be-hype-gen-2-2026", image: "https://www.padelreference.com/storage/23410/8PprhqjQbSRN4BQh3fDhUYpxvIrfYt-metacmFxdWV0dGUtZGUtcGFkZWwtTG9rLUJlLUh5cGUtR2VuLTItZmFjZS53ZWJw-.webp", price: 89.90, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "Wilson Bela LS V3 2025", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-bela-ls-v3-2025", image: "https://www.padelreference.com/storage/16661/pTSQx23hhoS30CEzX3jwOYFjUf0q8J-metaRkFDRS53ZWJw-.webp", price: 159.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 10, effect: 7, tolerance: 7 } },
  { name: "Wilson Defy LS V1 2025", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-defy-ls-v1-2025", image: "https://www.padelreference.com/storage/14954/2Ob4jl2k6J6FvAjD59AVN3XnntQa4C-metaMS53ZWJw-.webp", price: 119.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 6, comfort: 8, maneuverability: 6, effect: 9, tolerance: 10 } },
  { name: "Wilson Endure V1", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-endure-v1", image: "https://www.padelreference.com/storage/23583/yiTtZg0CwQ2wCeLkF4OVZFNauVjD6N-metaMS5wbmc%3D-.webp", price: 179.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 10, comfort: 8, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Wilson Optix V2 Power Red", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-optix-v2-power-red", image: "https://www.padelreference.com/storage/23485/9Jz9HkZyY8g4VrMaQFF3NcR5s82SW9-metacmFxdWV0dGUtcGFkZWwtd2lsc29uLW9wdGl4LXYyLXBvd2VyLXJvdWdlLWZhY2Uud2VicA%3D%3D-.webp", price: 88.90, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 6, control: 8, comfort: 7, maneuverability: 8, effect: 6, tolerance: 6 } },
  // Added December 2026: 2027 season and missing 2026 models
  { name: "Babolat Veron Juan Lebron 3.1", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-veron-juan-lebron-31", image: "https://www.padelreference.com/storage/26567/Babolat-Veron-Juan-Lebron-3.1.webp", price: 239.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Babolat Viper Juan Lebron 3.1", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-viper-juan-lebron-31", image: "https://www.padelreference.com/storage/26554/Babolat-Viper-Juan-Lebron-3.1.webp", price: 389.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 6, maneuverability: 6, effect: 9, tolerance: 6 } },
  { name: "Babolat Viper Soft Juan Lebron 3.1", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-viper-soft-juan-lebron-31", image: "https://www.padelreference.com/storage/26562/Babolat-Viper-Soft-Juan-Lebron-3.1.webp", price: 299.9, shape: "Diamond", weight: 366.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 7, maneuverability: 6, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Hack 05 Comfort 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-05-comfort-2027", image: "https://www.padelreference.com/storage/26777/te%CC%81le%CC%81chargement-%2811%29.webp", price: 259.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 9, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Icon 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-icon-2027", image: "https://www.padelreference.com/storage/26267/raquette-de-padel-Bullpadel-Icon-2027-face.webp", price: 274.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Bullpadel Neuron 02 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-neuron-02-2027", image: "https://www.padelreference.com/storage/26207/raquette-de-padel-Bullpadel-neuron-02-2027-Face2.webp", price: 339.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 10, comfort: 7, maneuverability: 9, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Neuron 02 Edge Comfort 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-neuron-02-edge-comfort-2027", image: "https://www.padelreference.com/storage/26215/raquette-de-padel-Bullpadel-neuron-edge-comfort-02-2027-face_da4a7407-b91c-4779-84b2-8a0462c833df.webp", price: 259.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 9, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Pearl 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-pearl-2027", image: "https://www.padelreference.com/storage/26101/Design-sans-titre-%2818%29.webp", price: 294.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 6, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Vertex 05 Geo 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-geo-2027", image: "https://www.padelreference.com/storage/26187/raquette-de-padel-Bullpadel-vertex-geo-05-2027-face.webp", price: 349.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Vertex 05 Hybrid 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-hybrid-2027", image: "https://www.padelreference.com/storage/26181/raquette-de-padel-Bullpadel-vertex-hybrid-05-2027-face.webp", price: 349.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 10, comfort: 8, maneuverability: 9, effect: 9, tolerance: 9 } },
  { name: "Bullpadel Vertex 05 Woman 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-w-2027", image: "https://www.padelreference.com/storage/26193/raquette-de-padel-Bullpadel-vertex-woman-05-2027-face.webp", price: 294.9, shape: "Diamond", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 9, maneuverability: 9, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Xplo 02 Comfort 2027", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-xplo-02-comfort-2027", image: "https://www.padelreference.com/storage/26258/raquette-de-padel-bullpadel-xplo-comfort-2027-face.webp", price: 249.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "NOX Equation Hard Advanced 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-equation-hard-advanced-2027", image: "https://www.padelreference.com/storage/26870/equation-hard-advanced-2027-palas-paquhad27nox-6221168.webp", price: 124.9, shape: "Round", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 8, effect: 7, tolerance: 6 } },
  { name: "NOX Equation Soft Advanced 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-equation-soft-advanced-2027", image: "https://www.padelreference.com/storage/26875/equation-soft-advanced-2027-palas-paqusad27nox-1360409.webp", price: 124.9, shape: "Round", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 7 } },
  { name: "NOX Genius 12K Alum Xtrem 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-genius-12k-alum-xtrem-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26731/genius-12k-alum-xtrem-by-agustin-tapia-2027-palas-pagenius1227nox-8511530.webp", price: 389.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 10, comfort: 7, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "NOX Genius 12K Alum Xtrem Lite 2027", brand: "NOX", url: "https://www.padelreference.com/en/raquettes-de-padel/p/nox-genius-12k-alum-xtrem-lite-by-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26812/genius-12k-alum-xtrem-lite-by-agustin-tapia-2027-palas-pagenius12li27nox-9502961.webp", price: 389.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "NOX Genius 18K Alum 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-genius-18k-alum-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26716/genius-18k-alum-by-agustin-tapia-2027-palas-pagenius1827nox-8207354.webp", price: 389.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 10, comfort: 7, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "NOX Genius Attack 12K Alum Xtrem 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-genius-attack-12k-alum-xtrem-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26736/genius-attack-12k-alum-xtrem-by-agustin-tapia-2027-palas-pageniusat1227nox-3659832.webp", price: 389.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "NOX Genius Attack 18K Alum 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-genius-attack-18k-alum-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26725/genius-attack-18k-alum-by-agustin-tapia-2027-palas-pageniusat1827nox-8801520.webp", price: 389.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "NOX ML10 Pro Cup Coorp 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ml10-pro-cup-coorp-by-miguel-lamperti-2027", image: "https://www.padelreference.com/storage/26855/ml10-pro-cup-coorp-by-miguel-lamperti-2027-palas-papcupcop27nox-3987422.webp", price: 149.9, shape: "Round", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 6 } },
  { name: "NOX ML10 Pro Cup Rough 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ml10-pro-cup-rough-by-miguel-lamperti-2027", image: "https://www.padelreference.com/storage/26860/ml10-pro-cup-rough-by-miguel-lamperti-2027-palas-papcupro27nox-6477951.webp", price: 149.9, shape: "Round", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 9, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX ML10 Pro Cup Silver 2027", brand: "NOX", url: "https://www.padelreference.com/en/padelracketar/p/nox-ml10-pro-cup-silver-by-miguel-lamperti-2027", image: "https://www.padelreference.com/storage/26865/ml10-pro-cup-silver-by-miguel-lamperti-2027-palas-papcupli27nox-9103705.webp", price: 149.9, shape: "Round", weight: 357.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 9, effect: 8, tolerance: 6 } },
  { name: "NOX Pro Cup Hard 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-pro-cup-hard-by-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26845/pro-cup-hard-by-agustin-tapia-2027-palas-papchard27nox-9581970.webp", price: 199.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 6, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX Pro Cup Soft 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-pro-cup-soft-by-agustin-tapia-2027", image: "https://www.padelreference.com/storage/26850/pro-cup-soft-by-agustin-tapia-2027-palas-papcsoft27nox-3357078.webp", price: 199.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 6 } },
  { name: "NOX Ventus Attack 12K Xtrem 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-attack-12k-xtrem-by-aimar-goni-2027", image: "https://www.padelreference.com/storage/26825/ventus-attack-12k-xtrem-by-aimar-goni-2027-palas-paventusa1227nox-6084305.webp", price: 349.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "NOX Ventus Control 12K 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-control-12k-by-aranzazu-osoro-2027", image: "https://www.padelreference.com/storage/26840/ventus-control-12k-by-aranzazu-osoro-2027-palas-paventus1227nox-5172734.webp", price: 299.9, shape: "Round", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX Ventus Control 3K 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-control-3k-by-miguel-lamperti-2027", image: "https://www.padelreference.com/storage/26830/ventus-control-3k-by-miguel-lamperti-2027-palas-paventus327nox-6216966.webp", price: 349.9, shape: "Round", weight: 367.5, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX Ventus Hybrid 12K Lite 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-hybrid-12k-lite-2027", image: "https://www.padelreference.com/storage/26835/ventus-hybrid-12k-lite-2027-palas-pventus12hl27nox-8644376.webp", price: 299.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX Ventus Hybrid 12K Xtrem 2027", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-hybrid-12k-xtrem-by-edu-alonso-2027", image: "https://www.padelreference.com/storage/26820/ventus-hybrid-12k-xtrem-by-edu-alonso-2027-palas-paventush1227nox-2077072.webp", price: 349.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Oxdog Ultimate Pro Light 2027", brand: "Oxdog", url: "https://www.padelreference.com/en/raquettes-de-padel/p/oxdog-ultimate-pro-light-2027", image: "https://www.padelreference.com/storage/26915/raquette-de-padel-oxdog-ultimate-pro-light-2027.webp", price: 399.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 10, effect: 7, tolerance: 8 } },
  { name: "Siux Diablo Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-diablo-elite-2027", image: "https://www.padelreference.com/storage/26937/1.webp", price: 269.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 10, comfort: 7, maneuverability: 6, effect: 5, tolerance: 8 } },
  { name: "Siux Electra Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/palas-de-padel/p/siux-electra-elite-2027", image: "https://www.padelreference.com/storage/26938/1.webp", price: 269.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Siux Electra Pro 2027", brand: "Siux", url: "https://www.padelreference.com/en/palas-de-padel/p/siux-electra-pro-2027-red", image: "https://www.padelreference.com/storage/26880/1.webp", price: 349.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Siux Fenix Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-fenix-elite-2027", image: "https://www.padelreference.com/storage/26944/1.webp", price: 269.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Siux Fenix Pro 2027", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-fenix-pro-2027-black", image: "https://www.padelreference.com/storage/26895/1.webp", price: 349.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Siux Obsidian Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/palas-de-padel/p/siux-obsidian-elite-2027-green", image: "https://www.padelreference.com/storage/26898/1.webp", price: 269.9, shape: "Teardrop", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Siux Obsidian Pro 2027", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-obsidian-pro-2027-silver", image: "https://www.padelreference.com/storage/26751/1.webp", price: 349.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 9, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Siux Pegasus Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/raquettes-de-padel/p/siux-pegasus-elite-2027", image: "https://www.padelreference.com/storage/26941/1.webp", price: 269.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 7, effect: 7, tolerance: 9 } },
  { name: "Siux Pegasus Pro 2027", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-pegasus-pro-2027-black", image: "https://www.padelreference.com/storage/26886/1.webp", price: 349.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Siux Valkiria Elite 2027", brand: "Siux", url: "https://www.padelreference.com/en/padelrackets/p/siux-valkiria-elite-2027-white", image: "https://www.padelreference.com/storage/26901/1.webp", price: 269.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 8, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Adidas Arrow Hit Carbon Ctrl 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-arrow-hit-carbon-ctrl-2026", image: "https://www.padelreference.com/storage/22083/ua3FR1ZvUJR5f5wDsAeBydOfie28H4-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLWFycm93LWhpdC1DYXJib24tQ29udHJvbC0yMDI2LWZhY2Uud2VicA%3D%3D-.webp", price: 157.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Adidas Arrow Hit Ctrl 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-arrow-hit-ctrl-2026", image: "https://www.padelreference.com/storage/22088/iK9KbtQwMrXO0b1lVvGAiv6paAfqoX-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLUFycm93LUhpdC1Db250cm9sLTIwMjYtRmFjZS53ZWJw-.webp", price: 239.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Adidas Arrow Hit Pro EDT 2026", brand: "Adidas", url: "https://www.padelreference.com/en/palas-de-padel/p/adidas-arrow-hit-pro-edt-2026-ari-sanchez", image: "https://www.padelreference.com/storage/25192/raquette-de-padel-adidas-arrow-hit-pro-edt-2026-ari-sanchez.webp", price: 349.9, shape: "Diamond", weight: 367, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Adidas Cross It Carbon Ctrl 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-carbon-ctrl-35-2026", image: "https://www.padelreference.com/storage/20560/SpCFRxolupGVtHCt4e1RWjlcs6QhwB-metabmt1WDc0TXcucG5n-.webp", price: 189.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "Adidas Cross It Ctrl 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-ctrl-35-2026", image: "https://www.padelreference.com/storage/20608/GTRAWtPxG1DOUAH4cyZLMrtPeUzyVK-metaSk1qVkcyTXcucG5n-.webp", price: 214.9, shape: "Round", weight: 367.5, balance: "Handle Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Adidas Cross It Light Pro EDT 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-pro-edt-2026-marta-ortega", image: "https://www.padelreference.com/storage/25186/raquette-adidas-cross-it-pro-edt-2026-marta-ortega.webp", price: 249.9, shape: "Round", weight: 352, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Adidas Cross It Team Light 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-cross-it-team-light-35-2026", image: "https://www.padelreference.com/storage/21294/Ddcx3OitSWeeoRp6uJjNVavebnOtwT-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLWNyb3NzLWl0LXRlYW0tbGlnaHQtMy01LTIwMjYtZmFjZS5wbmcud2VicA%3D%3D-.webp", price: 96.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Adidas Drive 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-drive-black-35-2026", image: "https://www.padelreference.com/storage/21345/c0GdK1EfdLew1gJX3S87XV35IS3k7X-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLURyaXZlLTMtNS1ub2lyLTIwMjYtZmFjZS5wbmcud2VicA%3D%3D-.webp", price: 67.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 6, control: 7, comfort: 6, maneuverability: 7, effect: 5, tolerance: 6 } },
  { name: "Adidas Metalbone Carbon Ctrl 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-carbon-ctrl-35-2026", image: "https://www.padelreference.com/storage/20385/z4lby54jz20oWXBQtW1ly8rfq66oSV-metaUV9RQWcxYmcucG5n-.webp", price: 179.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Adidas Metalbone Pro EDT 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-pro-edt-2026-ale-galan", image: "https://www.padelreference.com/storage/25177/raquette-de-padel-adidas-metalbone-pro-edt-2026-ale-galan.webp", price: 328.9, shape: "Diamond", weight: 352, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Adidas Metalbone Reserve EDT 2026", brand: "Adidas", url: "https://www.padelreference.com/en/palas-de-padel/p/adidas-metalbone-reserve-edt-2026-ale-galan", image: "https://www.padelreference.com/storage/24234/HwvOlBGkE3Jw7TooHbvZpJUBsQz843-metaMS5wbmc%3D-.webp", price: 238.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Adidas Metalbone Superlight 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-superlight-35-2026", image: "https://www.padelreference.com/storage/21308/kRiqMtTw7WFPb64y4YnZp1QVwceQ7A-metaUmFxdWV0dGUtZGUtcGFkZWwtQWRpZGFzLU1ldGFsYm9uZS1zdXBlcmxpZ2h0LTIwMjYtZmFjZS5wbmcud2VicA%3D%3D-.webp", price: 129.9, shape: "Diamond", weight: 320, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 7, comfort: 8, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Adidas Metalbone Team Light 3.5 2026", brand: "Adidas", url: "https://www.padelreference.com/en/palas-de-padel/p/adidas-metalbone-team-light-35-2026", image: "https://www.padelreference.com/storage/20409/oYgTZUaMO0LJ8gx8WIdEZ4qZdYWqu4-metadzdIajVpbGcucG5n-.webp", price: 139.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Babolat Counter Veron 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-counter-veron-2026-padel-racket", image: "https://www.padelreference.com/storage/22663/IARz0bv8IHE1Q1fCeRE6W656kMHUkK-metaMS5wbmc%3D-.webp", price: 169.9, shape: "Round", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Babolat Viper Juan Lebron 3.0 FW 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-viper-juan-lebron-3-fw-20262", image: "https://www.padelreference.com/storage/24854/viper-jl-30-fw.jpg.webp", price: 269.9, shape: "Diamond", weight: 372.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 6, maneuverability: 6, effect: 9, tolerance: 6 } },
  { name: "Babolat Viper Soft Juan Lebron 3.0 2026", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-viper-soft-juan-lebron-3.0-2026", image: "https://www.padelreference.com/storage/21140/GYde6hEJ3wsy4UWcnQ9252JH6wrqjo-metaMS5wbmc%3D-.webp", price: 249.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 7, maneuverability: 6, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Elite Woman 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-elite-w-26", image: "https://www.padelreference.com/storage/18853/NK8GEfXinXnZuOLcVN2bnzo6ZJnUcI-metacmFxdWV0dGUtYnVsbHBhZGVsLWVsaXRlLXctMjYuanBn-.webp", price: 199.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 9, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Flow Legend 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-flow-legend-2026", image: "https://www.padelreference.com/storage/18838/eQVnN9Y41Dzlge299rQgj1IAC6JvPH-metacmFxdWV0dGUtYnVsbHBhZGVsLWZsb3ctbGVnZW5kLmpwZw%3D%3D-.webp", price: 172.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Bullpadel Hack 04 Comfort 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padelschlager/p/bullpadel-hack-04-comfort-2026", image: "https://www.padelreference.com/storage/18700/1lj0zPnNwJzrGk1JKhWVpu3OKbYyhh-metacmFxdWV0dGUtYnVsbHBhZGVsLWhhY2stMDQtY21mLTI2LmpwZw%3D%3D-.webp", price: 139.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Bullpadel Hack 04 Hybrid Cloud 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-hack-04-hybrid-cloud-2026", image: "https://www.padelreference.com/storage/22363/CcAx7YutaZiTeuqUBOe4lZzwmTxRKk-metaaGFjazA0aHlicmlkY2xvdWQud2VicA%3D%3D-.webp", price: 188.9, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 9, maneuverability: 8, effect: 9, tolerance: 7 } },
  { name: "Bullpadel Icon 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-icon-26", image: "https://www.padelreference.com/storage/18834/v194Q7SviqxUy3nEyfz985tKXVvT3z-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLUljb24yMDI2LUZhY2UucG5nLndlYnA%3D-.webp", price: 179.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 10, control: 9, comfort: 7, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "Bullpadel Indiga Control 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-indiga-ctr-26", image: "https://www.padelreference.com/storage/20320/48WrYSzZ79xIerUtyK2fMvRLwgTjwV-metacmFxdWV0dGUtcGFkZWwtYnVsbHBhZGVsLWluZGlnYS1jdHItMjAyNi5qcGc%3D-.webp", price: 71.9, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 5, comfort: 9, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Indiga Power 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel-bullpadel/p/bullpadel-indiga-pwr-26", image: "https://www.padelreference.com/storage/20304/1kmwvay0oMyjavbWAouMoHAreCfTwX-metacmFxdWV0dGUtcGFkZWwtYnVsbHBhZGVsLWluZGlnYS1wd3ItMjAyNi5qcGc%3D-.webp", price: 68.9, shape: "Diamond", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 5, comfort: 9, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Indiga Woman 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/bullpadel-padel-rackets/p/bullpadel-indiga-w-26", image: "https://www.padelreference.com/storage/20285/IMVHWkWyYZLR23jxBvQc8O0M9THrkE-metaYnVsbHBhZGVsLWluZGlnYS13LTI2LWZlbW1lLmpwZw%3D%3D-.webp", price: 71.9, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 3, control: 5, comfort: 9, maneuverability: 9, effect: 5, tolerance: 8 } },
  { name: "Bullpadel Ionic Control 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-ionic-control-26", image: "https://www.padelreference.com/storage/20535/eBrF52pyGRuZdqQWVD7cQpb14vk1Vi-metadW5uYW1lZC5qcGc%3D-.webp", price: 143.9, shape: "Round", weight: 352.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 9, maneuverability: 9, effect: 7, tolerance: 9 } },
  { name: "Bullpadel Ionic Light 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-ionic-light-26", image: "https://www.padelreference.com/storage/20527/6qJsOVGUG5AqH93HQV5NaBLdPkoT5Z-metadW5uYW1lZCAoMykuanBn-.webp", price: 119.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 8, maneuverability: 8, effect: 7, tolerance: 7 } },
  { name: "Bullpadel Neuron 02 Cloud 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-neuron-02-cloud-2026", image: "https://www.padelreference.com/storage/22370/3BzWy3GC7wRnWBKNy1mkAD6tfnW9UJ-metaYnVsbHBhZGVsLW5ldXJvbi0wMi1jbG91ZC0yMDI2LmpwZw%3D%3D-.webp", price: 199.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 9, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Bullpadel Neuron 02 Edge 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-neuron-02-edge-2026", image: "https://www.padelreference.com/storage/18824/15mDyEeD84UpZGjtf9Qh5CC5UyuTxT-metabmV1cm9uMDJlZGdlLmpwZy53ZWJw-.webp", price: 198.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 8, maneuverability: 8, effect: 7, tolerance: 7 } },
  { name: "Bullpadel Pearl 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/bullpadel-padel-rackets/p/bullpadel-pearl-26", image: "https://www.padelreference.com/storage/18097/nuHpmT4PqRjn2q7a0dipYl2Q5LqGvZ-metaUGFsYV9CdWxscGFkZWxfUGVhcmxfMjAyNl9CZWFfR29uemFsZXpfUGFkZWxfUmFja2V0X05ld19OdWV2YV8xNzI4eC53Z.webp", price: 223.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 6, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Bullpadel Vertex 05 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padelrackets/p/bullpadel-vertex-05-2026", image: "https://www.padelreference.com/storage/18630/2ftAokr88m53p3eoYMrOmOVBR8LA55-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVscGFkZWwtVmVydGV4LTA0LTIwMjYtZmFjZS5qcGc%3D-.webp", price: 219.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Bullpadel Vertex 05 Woman 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/padelrackets/p/bullpadel-vertex-05-woman-2026", image: "https://www.padelreference.com/storage/18645/l9BcDS4ynOykqTwe8snjLfRpgc2c7m-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLVZlcnRleC0wNS1Xb21hbi0yMDI2LUZhY2VfYzIyNjMyMjYtMGQ2OC00Z.webp", price: 156.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 8, maneuverability: 8, effect: 9, tolerance: 8 } },
  { name: "Bullpadel Wonder 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-wonder-26", image: "https://www.padelreference.com/storage/18859/8FUnbYf4UkZ8Gh2hr5Y89s3ZhDv2z2-metacmFxdWV0dGUtYnVsbHBhZGVsLXdvbmRlci5qcGc%3D-.webp", price: 199.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 7, tolerance: 9 } },
  { name: "Bullpadel Xplo 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/bullpadel-padel-rackets/p/bullpadel-xplo-26", image: "https://www.padelreference.com/storage/18680/30Lm6Ecn7QK1FbiM34UGgUBjYjX5f5-metaQlVMTFBBREVMWFBMTzIwMjZNQVJUSU5ESU5FTk5PX1BhbGFfMV85NjB4OTYwX2Nyb3BfY2VudGVyLmpwZy53ZWJw-.webp", price: 214.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 7, maneuverability: 7, effect: 7, tolerance: 6 } },
  { name: "Bullpadel Xplo Comfort 2026", brand: "Bullpadel", url: "https://www.padelreference.com/en/raquettes-de-padel/p/bullpadel-xplo-comfort-26", image: "https://www.padelreference.com/storage/18692/zLJkmLJuuw5QqOukWEoaK2ZwwNsIJe-metaQlVMTFBBREVMWFBMT0NNRjIwMjZNQVJUSU5ESU5FTk5PX1BhbGFfMV85NjB4OTYwX2Nyb3BfY2VudGVyLmpwZy53ZWJw-.webp", price: 161.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 9, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "HEAD Bolt 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-bolt-2026-rd-bk", image: "https://www.padelreference.com/storage/22558/UDMibuM4rpF5Sn4jvPL8HS6kzaSt9L-metaaGVhZC1yYXF1ZXR0ZS1kZS1wYWRlbC1ib2x0LTIwMjYud2VicA%3D%3D-.webp", price: 76.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 6, control: 6, comfort: 9, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "HEAD Radical Team Light 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-radical-team-light-2026", image: "https://www.padelreference.com/storage/21794/iWirLoenac5CWjyBaQAT3gL9vC56Aa-metaMjIyMDY2IFJhZGljYWwgVGVhbSBMaWdodCAyMDI2XzIgS29waWUucG5n-.webp", price: 101.9, shape: "Round", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 6, control: 9, comfort: 9, maneuverability: 9, effect: 6, tolerance: 9 } },
  { name: "HEAD Vibe 2026", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-vibe-2026-bl-yl", image: "https://www.padelreference.com/storage/22857/u2aOZwep3dT9ESsRuWqtgeJBhtZULY-metaMzI0NTM3LmpwZw%3D%3D-.webp", price: 72.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 9, effect: 5, tolerance: 8 } },
  { name: "Lacoste L MAX", brand: "Lacoste", url: "https://www.padelreference.com/en/padel-rackets/p/lacoste-l-max", image: "https://www.padelreference.com/storage/26494/413467_1.webp", price: 349.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Lacoste L SOFT", brand: "Lacoste", url: "https://www.padelreference.com/en/padel-rackets/p/lacoste-l-soft", image: "https://www.padelreference.com/storage/26488/2_9f06e0d6-3157-4a07-9726-eb523bbdad0f_900x.webp", price: 249.9, shape: "Teardrop", weight: 345, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 9, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Lok Be Flow Gen 2 Yellow 2026", brand: "Lok", url: "https://www.padelreference.com/en/raquettes-de-padel/p/lok-be-flow-gen-2-yellow-2026", image: "https://www.padelreference.com/storage/23433/qozPFF1bhZbxYg6BLbdvGazVrvfUVa-metacmFxdWV0dGUtZGUtcGFkZWwtbG9rLWJlLWZsb3ctZ2VuLTItamF1bmUtMjAyNi1mYWNlMS53ZWJw-.webp", price: 89.9, shape: "Round", weight: 365, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 8, effect: 7, tolerance: 9 } },
  { name: "Lok CARB-ON Flow Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-carb-on-flow-gen-2-2026", image: "https://www.padelreference.com/storage/25164/raquette-de-padel-lok-carbon-flow-gen-2-2026-face.png.webp", price: 224.9, shape: "Round", weight: 360, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Lok CARB-ON Hype Gen 2 Franco Dal Bianco 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-carb-on-hype-2-franco-dal-bianco-2026", image: "https://www.padelreference.com/storage/23387/7AB44caiYfe251t0lpUHESiXGUrAv7-metacmFxdWV0dGUtZGUtcGFkZWwtbG9rLWNhcmJvbi1mcmFuY28tZGFsLWJpYW5jby1nZW4tMi0yMDI2LWZhY2Uud2VicA%3D%3D-.webp", price: 199.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 6, effect: 7, tolerance: 7 } },
  { name: "Lok Easy Hype Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-easy-hype-gen-2-2026", image: "https://www.padelreference.com/storage/23400/m5cgoS8wJeIVMzdxWvAPW05tENbEpt-metacmFxdWV0dGUtZGUtcGFkZWwtbG9rLWVhc3ktaHlwZS1nZW4tMi0yMDI2LWZhY2Uud2VicA%3D%3D-.webp", price: 129.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Lok Jungle Lite 2026", brand: "Lok", url: "https://www.padelreference.com/en/raquettes-de-padel/p/lok-jungle-lite-2026", image: "https://www.padelreference.com/storage/23416/rd7HDjER5U0qNbt9o0ONSXeRJCXdo9-metacmFxdWV0dGUtZGUtcGFkZWwtTG9rLUp1bmdsZS1saXRlLWZhY2Uud2VicA%3D%3D-.webp", price: 119.9, shape: "Diamond", weight: 360, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Beginner", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "Lok Maxx Flow Gen 2 2026", brand: "Lok", url: "https://www.padelreference.com/en/padel-rackets/p/lok-maxx-flow-gen-2-2026", image: "https://www.padelreference.com/storage/23421/l3P6lXTu6hy04SC0EoL0Q3bAVdCBwl-metacmFxdWV0dGUtZGUtcGFkZWwtTG9rLU1heHgtZmxvdy1HZW4tMi1mYWNlMi53ZWJw-.webp", price: 194.9, shape: "Round", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 8 } },
  { name: "NOX AT10 Genius 12K Alum Xtrem Lite 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-AT10-genius-12K-alum-xtrem-lite-2026", image: "https://www.padelreference.com/storage/19671/g1ubf7eeNA4FQDEXAQOnWWx5Qr9tgN-metaYXQxMC1sdXh1cnktZ2VuaXVzLTEyay1hbHVtLXh0cmVtLWxpdGUtMjAyNi1ieS1hZ3VzdGluLXRhcGlhLXBhdDEwZ2Vua.webp", price: 259.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "NOX FR Prestige 2 2026", brand: "NOX", url: "https://www.padelreference.com/en/raquettes-de-padel/p/nox-fr-prestige-2-exclusive-2026", image: "https://www.padelreference.com/storage/18715/cLkH0tGsL5tKO99VaQyJSEei8AW8xg-metaMS5wbmc%3D-.webp", price: 169.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 9, comfort: 8, maneuverability: 8, effect: 9, tolerance: 7 } },
  { name: "NOX Ventus Hybrid 12K Lite 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-ventus-hybrid-12k-lite-2026", image: "https://www.padelreference.com/storage/19723/LvK0iHSTjNTFI77QnQUdOhxWK1TTDB-metadmVudHVzLWh5YnJpZC0xMmstbGl0ZS1wdmVudHVzMTJobC04NDM1Nzc4OTAyNzEzLTIzNTUyNjYuanBn-.webp", price: 179.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "NOX X-Hero 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-x-hero-red-2026", image: "https://www.padelreference.com/storage/19654/xdDR3I7p5yAd744k3wVWEci7bbmvDW-metaMSAtIENvcGllLmpwZw%3D%3D-.webp", price: 64.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 8, comfort: 8, maneuverability: 8, effect: 5, tolerance: 8 } },
  { name: "NOX X-One 2026", brand: "NOX", url: "https://www.padelreference.com/en/padel-rackets/p/nox-x-one-2026", image: "https://www.padelreference.com/storage/25311/x-one-palas-pxone26nox-3552916.webp", price: 79.9, shape: "Round", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 9, effect: 7, tolerance: 9 } },
  { name: "Oxdog Hyper Pro+ 2.0 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/raquettes-de-padel/p/oxdog-hyper-pro-plus-2-2026", image: "https://www.padelreference.com/storage/21489/L1UWu7KG6B9V4BKdR20GymboKnACFx-metaMS5wbmc%3D-.webp", price: 319.9, shape: "Teardrop", weight: 370, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 8, effect: 9, tolerance: 9 } },
  { name: "Oxdog Pure Court 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/palas-de-padel/p/oxdog-pure-court-2026", image: "https://www.padelreference.com/storage/21625/lCzT1ca4jVkLvRaCZdVmgDlNBqIwMG-metaMS5wbmc%3D-.webp", price: 149.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 8 } },
  { name: "Oxdog Pure Tour X 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-pure-tour-x-2026", image: "https://www.padelreference.com/storage/21605/whloVBY9ZAtJ5crw4NpT0Fovo5X4MN-metaMS5wbmc%3D-.webp", price: 249.9, shape: "Round", weight: 365, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 8, maneuverability: 7, effect: 6, tolerance: 7 } },
  { name: "Oxdog Ultimate NXT-GEN 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-ultimate-nxt-gen-2026", image: "https://www.padelreference.com/storage/21436/RJzZxn0cLhcQFnSNlydfjv3kcWC09n-metaMS5wbmc%3D-.webp", price: 179.9, shape: "Diamond", weight: 345, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 9, control: 9, comfort: 7, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Oxdog Ultimate Pro + 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-ultimate-pro-plus-2026%20", image: "https://www.padelreference.com/storage/21239/iqkMgO1S8rlCU7uaBgSDQ6cWoPw9T7-metaMS5wbmc%3D-.webp", price: 339.9, shape: "Diamond", weight: 369, balance: "Head Heavy", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 9, tolerance: 6 } },
  { name: "Oxdog Ultimate Pro Smash 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/ultimate-pro-smash-2026", image: "https://www.padelreference.com/storage/21402/x5pB6N68DRgEg6kqcxzlb1j42G6bbK-metaMS5wbmc%3D-.webp", price: 329.9, shape: "Diamond", weight: 370, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Oxdog Ultimate Tour X 2026", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/oxdog-ultimate-tour-x-2026", image: "https://www.padelreference.com/storage/21418/aLcbDsv9RDjkL1KKTZAIBP7zHLPGWH-metaMS5wbmc%3D-.webp", price: 259.9, shape: "Diamond", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Pallap Evoforce Brightstar 2026", brand: "Pallap", url: "https://www.padelreference.com/en/palas-de-padel/p/pallap-evoforce-brightstar-2026", image: "https://www.padelreference.com/storage/25203/raquette-de-padel-pallap-evoforce-brightstar-2026-face.webp", price: 219.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Pallap Evoforce Dark Star 2026", brand: "Pallap", url: "https://www.padelreference.com/en/palas-de-padel/p/pallap-evoforce-dark-star-2026", image: "https://www.padelreference.com/storage/25005/EVOFORCE_DARK_STAR_A.webp", price: 219.9, shape: "Teardrop", weight: 365, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Pallap Evoforce Elite 2026", brand: "Pallap", url: "https://www.padelreference.com/en/padel-rackets/p/pallap-evoforce-elite-2026", image: "https://www.padelreference.com/storage/25199/raquette-de-padel-pallap-evoforce-elite-2026-face.png.webp", price: 238.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Pallap Evoforce Team Blue 2026", brand: "Pallap", url: "https://www.padelreference.com/en/padel-rackets/p/pallap-evoforce-team-blue-2026", image: "https://www.padelreference.com/storage/25013/EVOFORCE_TEAM_A.webp", price: 179.9, shape: "Teardrop", weight: 350, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 7, effect: 8, tolerance: 7 } },
  { name: "Siux Astra Go Hybrid 2026", brand: "Siux", url: "https://www.padelreference.com/en/siux-padel-rackets/p/siux-astra-go-hydrid-2026", image: "https://www.padelreference.com/storage/21854/pjxKWanpEnZuUr3GD44KXmDL3XrMkG-metaMS5qcGc%3D-.webp", price: 84.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 8, effect: 6, tolerance: 6 } },
  { name: "Siux Astra Go Hybrid Air 2026", brand: "Siux", url: "https://www.padelreference.com/en/padelschlager-siux/p/siux-astra-go-hybrid-air-2026", image: "https://www.padelreference.com/storage/21845/HZOrBLrUubVclXTdEK21g9Ev65KNPs-metaMS5qcGc%3D-.webp", price: 84.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 8, maneuverability: 8, effect: 6, tolerance: 6 } },
  { name: "Siux Beat Play Hybrid Air 2026", brand: "Siux", url: "https://www.padelreference.com/en/all-padel-rackets-for-women/p/siux-beat-play-hybrid-air-2026", image: "https://www.padelreference.com/storage/20777/sME9OQq48rYaXEoh4nDAuSfcLWTFp4-metaMS5wbmc%3D-.webp", price: 54.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 7, comfort: 7, maneuverability: 7, effect: 5, tolerance: 8 } },
  { name: "Siux Diablo Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/raquettes-de-padel/p/siux-diablo-pro-2026-night-blue", image: "https://www.padelreference.com/storage/19039/o3ia85BKMjU5NcC6f4YzR6dBo7rTVW-metaMS5wbmc%3D-.webp", price: 199.9, shape: "Teardrop", weight: 367.5, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Siux Electra Stupa Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-electra-stupa-pro-2026-fire-red", image: "https://www.padelreference.com/storage/19048/dVM8oX8Cpz07Mk23T1YzQelTvODK37-metaMS5wbmc%3D-.webp", price: 189.9, shape: "Teardrop", weight: 362.5, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 9, comfort: 7, maneuverability: 7, effect: 9, tolerance: 7 } },
  { name: "Siux Fenix Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/padelschlager/p/siux-fenix-pro-2026-glow-purple", image: "https://www.padelreference.com/storage/19064/J43uxosr4Po1CcIvdbjiWAaELxhmRs-metaMS5wbmc%3D-.webp", price: 199.9, shape: "Diamond", weight: 367.5, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 7, comfort: 7, maneuverability: 7, effect: 7, tolerance: 7 } },
  { name: "Siux Pegasus Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-pegasus-pro-2026-orange-lava", image: "https://www.padelreference.com/storage/19165/HW1tglRnEdtCepmGgFy9VtPRyhwsu1-metaMS5wbmc%3D-.webp", price: 199.9, shape: "Teardrop", weight: 362.5, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 6, effect: 5, tolerance: 7 } },
  { name: "Siux Trilogy Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/raquettes-de-padel/p/siux-trilogy-pro-ash-green-2026", image: "https://www.padelreference.com/storage/18955/USE1nv6TJdxR06XaXlN4fy81t3sq6x-metaMS5wbmc%3D-.webp", price: 174.9, shape: "Round", weight: 362.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 10, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Siux Valkiria Pro 2026", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-valkiria-pro-2026", image: "https://www.padelreference.com/storage/20743/0lLqmHrRxFvoLBAZdHTipcV8gWwMvT-metaUmFxdWV0dGUtZGUtcGFkZWwtU2l1eC12YWxraXJpYS1wcm8tMjAyNi1mYWNlLnBuZy53ZWJw-.webp", price: 239.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 9, effect: 5, tolerance: 7 } },
  { name: "Tecnifibre Curva Soft Jules Marie 2026", brand: "Tecnifibre", url: "https://www.padelreference.com/en/palas-de-padel/p/Jules-Marie-Tecnifibre-Curva-Soft-2026", image: "https://www.padelreference.com/storage/20308/jl8qRxXFXXKPauQoKbL8gsPuNqoXWv-metaQ2FwdHVyZSBk4oCZZcyBY3JhbiAyMDI1LTEwLTMwIGHMgCAxMS40MC40OC5wbmc%3D-.webp", price: 119, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 9, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "Wilson Blade LS V4 2026", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-blade-ls-v4-2026-green", image: "https://www.padelreference.com/storage/25469/Raquette-de-padel-wilson-blade-ls-vert-2026-Face.png.webp", price: 119.9, shape: "Teardrop", weight: 360, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 8, maneuverability: 8, effect: 8, tolerance: 9 } },
  { name: "Wilson Defy LS V1 SE 2026", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-defy-ls-v1-special-edition-20261", image: "https://www.padelreference.com/storage/25159/wilson-defy-ls-v1-se-2026.webp", price: 179.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Wilson Defy Pro V1 SE 2026", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-defy-pro-v1-se-2026", image: "https://www.padelreference.com/storage/25156/wilson-defy-pro-v1-se-2026.webp", price: 239.9, shape: "Diamond", weight: 368, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 10, control: 8, comfort: 8, maneuverability: 9, effect: 9, tolerance: 8 } },
  { name: "Wilson Defy V1 SE 2026", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-defy-v1-se-2026", image: "https://www.padelreference.com/storage/25153/wilson-defy-v1-se-2026.webp", price: 199.9, shape: "Diamond", weight: 365, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 7, maneuverability: 8, effect: 9, tolerance: 7 } },
  // Added December 2026: light rackets (330 to 355 g) for tired arms and joint trouble
  { name: "Babolat Dyna Spirit", brand: "Babolat", url: "https://www.padelreference.com/en/padel-rackets/p/babolat-dyna-spirit", image: "https://www.padelreference.com/storage/5442/raquette-babolat-dyna-spirit.webp", price: 132.9, shape: "Teardrop", weight: 330, balance: "Balanced", feel: "Stiff / Power", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "HEAD Gravity Team Light 2024", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-gravity-team-light-2024", image: "https://www.padelreference.com/storage/10571/BVoChRzb99kKe05CN0Ryqay1QVrJrq-metaMjI0MDY0X0dyYXZpdHkgVGVhbSBMaWdodCAyMDI0XzJfMS5wbmc%3D-.webp", price: 99.9, shape: "Round", weight: 340, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 5, control: 8, comfort: 9, maneuverability: 10, effect: 5, tolerance: 7 } },
  { name: "HEAD Speed One 2025", brand: "HEAD", url: "https://www.padelreference.com/en/head-padel-rackets/p/head-speed-one-2025", image: "https://www.padelreference.com/storage/11901/kgytxO3s5zCXoPqbJi14ZSzTHyjr6R-metaMjIxMDU1X1NwZWVkIE9uZSAyMDI1XzJfMS5wbmc%3D-.webp", price: 152.9, shape: "Teardrop", weight: 345, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 7, comfort: 7, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Adidas Drive Light 3.4 2025", brand: "Adidas", url: "https://www.padelreference.com/en/adidas-padel-rackets/p/adidas-drive-light-34-2025", image: "https://www.padelreference.com/storage/12968/Rqg71kzPRNMKrQOjAvRIOFXe2A9qB9-metaYWRpZGFzLWRyaXZlLWJsYWNrLTM0LTIwMjUuanBn-.webp", price: 69.9, shape: "Round", weight: 345, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 5, comfort: 7, maneuverability: 9, effect: 5, tolerance: 8 } },
  { name: "Cork Classic II", brand: "Cork", url: "https://www.padelreference.com/en/padel-rackets/p/cork-classic-2", image: "https://www.padelreference.com/storage/20363/ah3ADwQIqZYqVta9ea81ubQ4rfg3gj-metaMS5wbmc%3D-.webp", price: 329.9, shape: "Round", weight: 345, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 9, comfort: 10, maneuverability: 10, effect: 6, tolerance: 10 } },
  { name: "Oxdog Pure Woman Air", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/pure-woman-air", image: "https://www.padelreference.com/storage/25331/fiche-produit-%2811%29.webp", price: 279.9, shape: "Teardrop", weight: 340, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 7, maneuverability: 9, effect: 9, tolerance: 7 } },
  { name: "Oxdog Hyper Woman Air", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/hyper-woman-air", image: "https://www.padelreference.com/storage/25326/fiche-produit-%2811%29.webp", price: 279.9, shape: "Round", weight: 345, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 10, effect: 9, tolerance: 8 } },
  { name: "Oxdog Ultimate Women Air", brand: "Oxdog", url: "https://www.padelreference.com/en/padel-rackets/p/ultimate-women-air", image: "https://www.padelreference.com/storage/25321/fiche-produit-%2818%29.webp", price: 279.9, shape: "Diamond", weight: 350, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 8, control: 6, comfort: 7, maneuverability: 8, effect: 9, tolerance: 6 } },
  { name: "Wilson Accent LT 2024", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-accent-LT-2024", image: "https://www.padelreference.com/storage/20246/pVpPB9mda2aToicUzVURYcT0EFRDc8-metaMS5wbmc%3D-.webp", price: 134.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 7, control: 7, comfort: 7, maneuverability: 9, effect: 7, tolerance: 7 } },
  { name: "Adidas Metalbone 3.3 2024", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-33-2024", image: "https://www.padelreference.com/storage/5852/raquette-adidas-metalbone-33-2024.webp", price: 234.9, shape: "Diamond", weight: 350, balance: "Head Heavy", feel: "Hybrid / Intermediate", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 7, effect: 9, tolerance: 8 } },
  { name: "Adidas Metalbone CTRL 3.3 2024", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-metalbone-ctrl-33-2024", image: "https://www.padelreference.com/storage/5979/raquette-adidas-metalbone-ctrl-32-2023.webp", price: 243.9, shape: "Round", weight: 350, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 7, control: 7, comfort: 7, maneuverability: 9, effect: 7, tolerance: 8 } },
  { name: "HEAD Evo Speed 2025", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-evo-speed-2025", image: "https://www.padelreference.com/storage/11917/rJBh4xTDZey77KHLh8oZMcIkgfOhqA-metaMjI2NDA1X0V2byBTcGVlZCAyMDI1XzIucG5n-.webp", price: 69.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 7, comfort: 8, maneuverability: 9, effect: 5, tolerance: 8 } },
  { name: "HEAD Vibe 2025", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-vibe-2025-gr-bk", image: "https://www.padelreference.com/storage/13313/wW8WcJP92L5925ouMMKWCsMbYmJzVM-metaNTEyMTg4LmpwZw%3D%3D-.webp", price: 74.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 5, control: 5, comfort: 10, maneuverability: 9, effect: 5, tolerance: 9 } },
  { name: "Osaka Deshi Control Iconic Black", brand: "Osaka", url: "https://www.padelreference.com/en/padel-rackets/p/osaka-deshi-control-iconic-black", image: "https://www.padelreference.com/storage/13405/EQy78Oq2B8PO6mEd7DbDvQ5BiuTZ0s-metaMS5wbmc%3D-.webp", price: 89.9, shape: "Round", weight: 350, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 5, control: 7, comfort: 10, maneuverability: 10, effect: 9, tolerance: 9 } },
  { name: "Dunlop Galactica Lite 2025", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-pdl-25-galactica-lite", image: "https://www.padelreference.com/storage/13784/PMyvI1eDNBIWhyBYxDQOOBYGF0tQzb-metaMTAzNTk5NDJfRFAyNV9HQUxBQ1RJQ0FMSVRFXzEtcmVtb3ZlYmctcHJldmlldy5wbmc%3D-.webp", price: 144.9, shape: "Teardrop", weight: 350, balance: "Balanced", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 6, control: 7, comfort: 7, maneuverability: 9, effect: 9, tolerance: 7 } },
  { name: "Slazenger Metal Series Epic Copper", brand: "Slazenger", url: "https://www.padelreference.com/en/padel-rackets/p/slazenger-metal-series-epic-copper", image: "https://www.padelreference.com/storage/14012/jzygHQiq3HjQpR6OF2I9B9rffEaIcE-metaZXBpY2NvcHBlcl8xMDgweC53ZWJw-.webp", price: 218.9, shape: "Round", weight: 350, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 6, comfort: 7, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "HEAD Extreme One 2025", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-extreme-one-2025-padel-racket", image: "https://www.padelreference.com/storage/21658/RXmbPrLv8JvWs98k9zvV90raIxBMX9-metacmFxdWV0dGUtZGUtcGFkZWwtaGVhZC1leHRyZW1lLW9uZS0yMDI1LTNxLmpwZw%3D%3D-.webp", price: 229.9, shape: "Diamond", weight: 350, balance: "Head Heavy", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 9, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Pallap Evoforce Team Pink 2026", brand: "Pallap", url: "https://www.padelreference.com/en/padel-rackets/p/pallap-evoforce-team-pink-2026", image: "https://www.padelreference.com/storage/25009/EVOFORCE_TEAM_WOMEN_A.webp", price: 179.9, shape: "Teardrop", weight: 350, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 9, comfort: 8, maneuverability: 8, effect: 8, tolerance: 7 } },
  { name: "Siux Trilogy Lite Air 4 Women 2024", brand: "Siux", url: "https://www.padelreference.com/en/padel-rackets/p/siux-trilogy-lite-air-4-women-2024", image: "https://www.padelreference.com/storage/6289/raquette-siux-trilogy-lite-air-4-women-2024.webp", price: 129, shape: "Round", weight: 351, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 8, comfort: 8, maneuverability: 7, effect: 7, tolerance: 8 } },
  { name: "Bullpadel Ionic Control 2024", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-ionic-control-2024", image: "https://www.padelreference.com/storage/5787/raquette-bullpadel-ionic-control-2024.webp", price: 109.9, shape: "Round", weight: 352.5, balance: "Handle Heavy", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 6, control: 7, comfort: 9, maneuverability: 9, effect: 7, tolerance: 9 } },
  { name: "Bullpadel Flow Woman 2025", brand: "Bullpadel", url: "https://www.padelreference.com/en/bullpadel-padel-rackets/p/bullpadel-flow-woman-25", image: "https://www.padelreference.com/storage/10785/tzhTaxWE4ek3KxBjFqYwS1vIGGv8pY-metaUmFxdWV0dGUtZGUtcGFkZWwtQnVsbHBhZGVsLUZsb3ctV29tYW4tMjAyNS1GYWNlXzE3ZDdmY2JhLTEyMWUtNGUyYS1hZ.webp", price: 149.9, shape: "Diamond", weight: 352.5, balance: "Balanced", feel: "Stiff / Power", level: "Advanced to Expert", ratings: { power: 8, control: 6, comfort: 8, maneuverability: 8, effect: 9, tolerance: 7 } },
  { name: "Adidas Arrow Hit Light Ari Sánchez", brand: "Adidas", url: "https://www.padelreference.com/en/padel-rackets/p/adidas-arrow-hit-light-ari-sanchez", image: "https://www.padelreference.com/storage/26298/pala-de-padel-adidas-arrow-hit-light-ari-sanchez_jpg.webp", price: 219.9, shape: "Diamond", weight: 352.5, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 9, control: 8, comfort: 8, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "HEAD Speed Motion 2025", brand: "HEAD", url: "https://www.padelreference.com/en/padel-rackets/p/head-speed-motion-2025", image: "https://www.padelreference.com/storage/11885/Dy4mR5q39c2qrlUPgmN0Xr2gNLRlAv-metaMjIxMDc1X1NwZWVkIE1vdGlvbiAyMDI1XzJfMi5wbmc%3D-.webp", price: 149.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 8, control: 9, comfort: 8, maneuverability: 8, effect: 6, tolerance: 8 } },
  { name: "Dunlop Galactica OS Lite 2025", brand: "Dunlop", url: "https://www.padelreference.com/en/padel-rackets/p/dunlop-galactica-os-lite-2025", image: "https://www.padelreference.com/storage/18021/SWFmZby6IGAWsY0k3lTR7dvyp8ZpXZ-metaZHVubG9wLWdhbGFjdGljYS1vcy1saXRlLTIwMjUuanBn-.webp", price: 142.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Beginner", ratings: { power: 7, control: 9, comfort: 7, maneuverability: 8, effect: 7, tolerance: 6 } },
  { name: "Wilson Endure LS V1", brand: "Wilson", url: "https://www.padelreference.com/en/padel-rackets/p/wilson-endure-ls-v1", image: "https://www.padelreference.com/storage/23590/sm7wy9FuDXzI4BxjktCA5F3H3qTpTc-metaMS5wbmc%3D-.webp", price: 133.9, shape: "Round", weight: 355, balance: "Handle Heavy", feel: "Flexible / Comfort", level: "Intermediate", ratings: { power: 6, control: 10, comfort: 10, maneuverability: 9, effect: 8, tolerance: 8 } },
  { name: "Bullpadel Vertex 05 Woman Cloud", brand: "Bullpadel", url: "https://www.padelreference.com/en/padel-rackets/p/bullpadel-vertex-05-w-cloud", image: "https://www.padelreference.com/storage/22360/DB8v8m8WIiWYAfMnoJVZ8jmBQj4mod-metaYnVsbHBhZGVsLXZlcnRleC0wNS13b21hbi1jbG91ZC0yMDI2LmpwZw%3D%3D-.webp", price: 214.9, shape: "Diamond", weight: 355, balance: "Head Heavy", feel: "Flexible / Comfort", level: "Advanced to Expert", ratings: { power: 8, control: 7, comfort: 7, maneuverability: 8, effect: 7, tolerance: 8 } },
  { name: "Tecnifibre Wall Breaker 355", brand: "Tecnifibre", url: "https://www.padelreference.com/en/tecnifibre-padel-rackets/p/tecnifibre-wall-breaker-355", image: "https://www.padelreference.com/storage/5549/raquette-tecnifibre-wall-breaker-355.webp", price: 64.9, shape: "Teardrop", weight: 355, balance: "Balanced", feel: "Hybrid / Intermediate", level: "Intermediate", ratings: { power: 7, control: 8, comfort: 7, maneuverability: 8, effect: 7, tolerance: 7 } }
];

const BALANCE_MAP = { "Handle Heavy": "Low", "Balanced": "Medium", "Head Heavy": "High" };
const FEEL_HARDNESS = { "Flexible / Comfort": 4, "Hybrid / Intermediate": 5.5, "Stiff / Power": 8 };
const LEVEL_MAP = { "Beginner": "Beginner", "Intermediate": "Intermediate", "Advanced to Expert": "Advanced" };

function normalizeRacket(raw) {
  const r = raw.ratings;
  const level = LEVEL_MAP[raw.level];
  return {
    name: raw.name,
    brand: raw.brand,
    url: raw.url,
    image: raw.image,
    price: raw.price,
    form: raw.shape,
    weight: raw.weight,
    balance: BALANCE_MAP[raw.balance],
    feel: raw.feel,
    hardness: FEEL_HARDNESS[raw.feel],
    level,
    season: +(raw.name.match(/\b20\d\d\b/) || [0])[0],
    retired: !!raw.retired,
    power: r.power,
    control: r.control,
    comfort: r.comfort,
    maneuver: r.maneuverability,
    effect: r.effect,
    forgiveness: r.tolerance,
    // Not published by the shop: derived from its ratings and level label
    net: (r.maneuverability + r.control) / 2,
    defense: (r.control + r.tolerance) / 2
  };
}

const ALL_RACKETS = PADELREFERENCE_DATA.map(normalizeRacket);
const RACKETS = ALL_RACKETS.filter(r => !r.retired);
const NEWEST_SEASON = Math.max(...RACKETS.map(r => r.season));

// Month the prices, links and ratings were last checked against the shop
const DATA_DATE = { de: "Dezember 2026", en: "December 2026" };

// The shop's ratings sit close together (mostly 7 to 9) and some models are rated high on everything.
// Scoring on the raw numbers therefore recommended the same few rackets to almost everybody.
// `fit` holds the share of the catalogue a rating beats (0 to 1), minus part of the racket's overall
// level, so it describes what a racket is good at rather than how high its total is.
// The raw ratings stay untouched and are what the pages show.
const FIT_STATS = ["power", "control", "comfort", "maneuver", "effect", "forgiveness"];
const FIT_LEVEL_DISCOUNT = 0.5;

const FORM_ORDER = { Round: 0, Teardrop: 1, Diamond: 2 };
const BALANCE_ORDER = { Low: 0, Medium: 1, High: 2 };

// 0 = round and handle-heavy, 1 = diamond and head-heavy. The shape counts more than the balance
// label, because brands use the balance words inconsistently (checked against lab measurements).
const headHeaviness = racket => (FORM_ORDER[racket.form] * 0.6 + BALANCE_ORDER[racket.balance] * 0.4) / 2;

function addFitValues(rackets) {
  const shareOf = valueOf => {
    const values = rackets.map(valueOf);
    return racket => {
      const value = valueOf(racket);
      return (values.filter(v => v < value).length + values.filter(v => v === value).length / 2) / values.length;
    };
  };
  // A tester's rating alone is a rough guide, so the build of the racket has a say as well
  const lightness = shareOf(r => -r.weight);
  const softness = shareOf(r => -r.hardness);
  const build = {
    power: [0.3, headHeaviness],
    comfort: [0.3, softness],
    maneuver: [0.5, r => (lightness(r) + 1 - headHeaviness(r)) / 2],
    forgiveness: [0.3, r => 1 - FORM_ORDER[r.form] / 2]
  };
  FIT_STATS.forEach(stat => {
    const share = shareOf(r => r[stat]);
    const [part, valueOf] = build[stat] || [0, () => 0];
    rackets.forEach(racket => { (racket.fit = racket.fit || {})[stat] = share(racket) * (1 - part) + valueOf(racket) * part; });
  });
  rackets.forEach(({ fit }) => {
    const overall = FIT_STATS.reduce((sum, stat) => sum + fit[stat], 0) / FIT_STATS.length;
    FIT_STATS.forEach(stat => { fit[stat] -= FIT_LEVEL_DISCOUNT * (overall - 0.5); });
  });
}

addFitValues(RACKETS);

function findRacketByName(name) {
  const needle = String(name || "").trim().toLowerCase();
  return needle ? ALL_RACKETS.find(r => r.name.toLowerCase() === needle) : undefined;
}

// Accepts an exact name, or a partial query that matches exactly one racket
// (Firefox Android has no datalist dropdown, so typing the full name is tedious).
function matchRacketQuery(query) {
  const exact = findRacketByName(query);
  if (exact) return exact;
  if (String(query || "").trim().length < 3) return undefined;
  const partial = searchRackets(ALL_RACKETS, query);
  return partial.length === 1 ? partial[0] : undefined;
}

// Every word of the query has to appear, in any order: "vertex 2027" finds "Bullpadel Vertex 05 2027"
function searchRackets(rackets, query) {
  const words = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
  return rackets.filter(r => {
    const text = `${r.name} ${r.brand}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
}

// ============================== i18n ==============================

// localStorage throws when site data is blocked — the app must keep working without it.
function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
}
function safeRemove(key) {
  try { localStorage.removeItem(key); } catch (e) { /* storage blocked */ }
}

const storedLang = safeGet("padelFinderLang");
let LANG = storedLang === "de" || storedLang === "en"
  ? storedLang
  : ((navigator.language || "").toLowerCase().startsWith("de") ? "de" : "en");

const UI = {
  de: {
    "hero.badge": "Padel Racket Finder",
    "hero.title1": "Finde deinen",
    "hero.title2": "perfekten Schläger",
    "hero.desc": "Ein kurzer Test zu deinem Spiel, deinem Arm und deinem Budget. Danach weißt du, welcher Schläger passt und warum.",
    "hero.cta": "Test starten",
    "hero.meta": "Quick oder Pro · unabhängig · persönliches Matching",
    "mode.badge": "Wähle deinen Test",
    "mode.title": "Quick oder Pro?",
    "mode.desc": "Beide Tests rechnen gleich und mit denselben Schlägern. Der Pro Test fragt zusätzlich nach Vorlieben.",
    "mode.quickTitle": "Quick Test",
    "mode.quickMeta": "13–16 Fragen · ca. 3 Min",
    "mode.quickDesc": "Fragt nur nach deinem Spiel. Du brauchst kein Vorwissen über Schläger.",
    "mode.quickCta": "Quick Test starten →",
    "mode.proTitle": "Pro Test",
    "mode.proMeta": "20–23 Fragen · ca. 5 Min",
    "mode.proDesc": "Zusätzlich deine Vorlieben bei Kopfform, Gewicht, Balance und Marken, plus No-Gos. Gut, wenn du schon Schläger kennst.",
    "mode.proCta": "Pro Test starten →",
    "mode.back": "← Zurück",
    "q.back": "← Zurück",
    "q.next": "Weiter →",
    "q.multiTag": " · Mehrfachauswahl",
    "q.frage": "Frage",
    "results.title": "Dein Match",
    "results.desc": n => `Dein Profil im Vergleich mit allen ${n} Schlägern im Finder.`,
    "analysis.title": "Dein Profil und dein Match",
    "analysis.desc": "Durchgezogen: was du dir wünschst. Gestrichelt: was dein Top-Match kann.",
    "analysis.legendUser": "Dein Profil",
    "radar.control": "Kontrolle",
    "radar.power": "Power",
    "radar.forgiveness": "Sweet Spot",
    "radar.comfort": "Komfort",
    "radar.net": "Netzspiel",
    "radar.defense": "Defensive",
    "stat.control": "Kontrolle",
    "stat.power": "Power",
    "stat.forgiveness": "Fehlertoleranz",
    "stat.comfort": "Komfort",
    "stat.maneuver": "Handling",
    "stat.effect": "Effet",
    "stat.weight": "Gewicht",
    "card.rank": n => n === 1 ? "Top-Match" : `Platz ${n}`,
    "card.priceLabel": "Preis",
    "card.priceText": `Stand: ${DATA_DATE.de}. Preise können sich ändern.`,
    "card.overBudget": "Liegt über deinem Budget: In deiner Preisklasse gibt es nicht genug passende Modelle.",
    "card.buy": "Im Shop ansehen ↗",
    "card.moreShops": "Preise vergleichen:",
    "card.source": "Testwerte &amp; Daten: padelreference.com",
    "notice": n => `<b>Hinweis:</b> Alle ${n} Schläger, ihre Specs, Testwerte (Power, Kontrolle, Komfort, Handling, Effet, Fehlertoleranz), Preise und Links stammen von padelreference.com (Stand: ${DATA_DATE.de}). Die Werte für Netzspiel und Defensive leiten wir daraus ab. Preise und Verfügbarkeit können sich ändern. Die zusätzlichen Links zu idealo.de, Padel-Point.de und Tennis-Point.de sind automatische Shop-Suchen nach dem Modellnamen, keine geprüften Produktseiten — bitte das gefundene Angebot vor dem Kauf mit dem Modell abgleichen.`,
    "restart": "Test erneut starten",
    "and": "und",
    "reasonFallback": "Dieser Schläger erzielt über alle deine Antworten hinweg die beste Gesamtbewertung.",
    "reasonTemplate": list => `Passt zu dir, weil er ${list} mitbringt.`,
    "reasonBrand": brand => ` Außerdem stammt er von deiner Wunschmarke ${brand}.`,
    "reason.control": "viel Kontrolle",
    "reason.power": "viel Power",
    "reason.comfort": "hohen Komfort",
    "reason.shape": shape => `die gewünschte ${shape}`,
    "reason.vsCurrent": (label, diff, name) => `${diff} ${diff === 1 ? "Punkt" : "Punkte"} mehr ${label} als dein ${name}`,
    "reason.lighterThanCurrent": (diff, name) => `${diff} g weniger Gewicht als dein ${name}`,
    "reason.cheaperThanCurrent": (diff, name) => `rund ${diff} € Ersparnis gegenüber deinem ${name}`,
    "alt.template": parts => `Im Vergleich zu deinem Top-Match: ${parts}.`,
    "alt.fallback": "Sehr ähnliches Profil wie dein Top-Match — eine gute Alternative, falls das erste Modell nicht verfügbar ist.",
    "alt.more": list => `mehr ${list}`,
    "alt.less": (list, hasMore) => `${hasMore ? "dafür " : ""}weniger ${list}`,
    "alt.cheaper": diff => `rund ${diff} € günstiger`,
    "alt.pricier": diff => `rund ${diff} € teurer`,
    "alt.shape": (a, b) => `Kopfform ${a} statt ${b}`,
    "player.typeTitle": name => `Dein Spielertyp: ${name}`,
    "player.stageLabel": "Entwicklungsstand",
    "player.nextStep": "Nächster Schritt:",
    "player.strengths": "Deine Stärken",
    "player.focus": "Deine Baustellen",
    "player.noFocus": "Keine angegeben",
    "player.tips": "Trainingstipps für dich",
    "player.ideas": "Ideen",
    "shape.Round": "Rund",
    "shape.Teardrop": "Teardrop",
    "shape.Diamond": "Diamond",
    "shapePhrase.Round": "runde Kopfform",
    "shapePhrase.Teardrop": "Teardrop-Kopfform",
    "shapePhrase.Diamond": "Diamond-Kopfform",
    "balance.Low": "grifflastig",
    "balance.Medium": "ausgewogen",
    "balance.High": "kopflastig",
    "feel.Flexible / Comfort": "weich",
    "feel.Hybrid / Intermediate": "mittel",
    "feel.Stiff / Power": "hart",
    "level.Beginner": "Einsteiger",
    "level.Intermediate": "Mittelklasse",
    "level.Advanced": "Fortgeschritten/\u200bProfi",
    "coreText": feel => `Kern ${feel}`,
    "lang.toggle": "Sprache wechseln",
    "share.invalid": "Dieser Link ist leider ungültig oder unvollständig.",
    "share.copyFailed": "Kopieren nicht möglich — bitte den Link manuell kopieren.",
    "restartShared": "Mach den Test selbst →",
    "invite.ownTest": "Jetzt selbst den kompletten Test machen →",
    "current.matched": name => `Gefunden: ${name}`,

    "share.copiedLink": "Link kopiert",
    "share.native": "Mein Padel Racket Fit",

    "history.title": "Dein Fortschritt",
    "history.vsLast": date => `Im Vergleich zu deinem Test vom ${date}:`,
    "history.sameTop": "Gleiches Top-Match wie letztes Mal.",
    "history.newTop": (from, to) => `Neues Top-Match: ${from} → ${to}.`,
    "history.statChange": (label, from, to) => `${label} ${from} → ${to}`,
    "history.noChange": "Keine Veränderung zu deinem letzten Test.",
    "history.clear": "Verlauf löschen",

    "invite.badge": "Einladung zum Doppel-Check",
    "invite.title": "Du wurdest eingeladen",
    "invite.desc": "Ein:e Freund:in hat dir seinen/ihren Padel-Profil-Check geschickt. Mach den kurzen Check und seht, wie gut ihr als Doppel zusammenpasst.",
    "invite.start": "Check starten",
    "partner.stepLabel": "Partner-Frage",
    "partner.resultTitle": "Euer Team-Profil",
    "partner.you": "Du",
    "partner.partner": "Partner:in",
    "partner.partnerTop": "Top-Match für deine:n Partner:in",
    "partner.yourTop": "Dein Top-Match",
    "partner.restart": "Partner-Check neu starten",
    "compat.bothNet": "Ihr spielt beide am liebsten am Netz — sprecht ab, wer bei Bedarf zurückfällt, sonst bleibt die Hinterfeld-Absicherung offen.",
    "compat.bothBack": "Ihr spielt beide am liebsten hinten — versucht abwechselnd auch ans Netz vorzurücken, sonst fehlt euch der Druck vorne.",
    "compat.complementary": "Starke Rollenverteilung: Einer von euch deckt eher das Netz ab, der andere die Defensive von hinten — ein Klassiker im Doppel.",
    "compat.balanced": "Ihr seid beide flexibel unterwegs — sprecht vor dem Match kurz ab, wer bei welchem Ballwechsel welche Seite/Position übernimmt.",
    "compat.powerControl": "Gute Ergänzung: Eine:r bringt mehr Power, der/die andere mehr Kontrolle — nutzt das gezielt beim Punktabschluss.",

    "browse.link": "Schläger vergleichen",
    "browse.badge": "Schläger-Datenbank",
    "browse.title": n => `Alle ${n} Schläger`,
    "browse.desc": "Suchen, filtern, Details ansehen und bis zu 3 Schläger direkt nebeneinander vergleichen.",
    "browse.searchPlaceholder": "Modell oder Marke suchen…",
    "browse.filterShape": "Kopfform",
    "browse.filterBrand": "Marke",
    "browse.filterLevel": "Niveau",
    "browse.allShapes": "Alle Formen",
    "browse.allBrands": "Alle Marken",
    "browse.allLevels": "Alle Niveaus",
    "browse.sortBy": "Sortieren nach",
    "browse.sortControl": "Kontrolle",
    "browse.sortPower": "Power",
    "browse.sortPriceAsc": "Preis aufsteigend",
    "browse.sortPriceDesc": "Preis absteigend",
    "browse.compareAdd": "+ Vergleichen",
    "browse.compareRemove": "− Entfernen",
    "browse.compareFull": "Max. 3 ausgewählt",
    "browse.compareBarText": n => `${n} von 3 zum Vergleich ausgewählt`,
    "browse.compareTitle": "Vergleich",
    "browse.compareClear": "Auswahl leeren",
    "browse.noResults": "Keine Schläger gefunden — Filter anpassen.",
    "browse.back": "← Zurück zur Startseite",
    "browse.resultsCount": n => `${n} Schläger`,

    "pwa.installTitle": "App installieren",
    "pwa.installDesc": "Auf dem Homescreen speichern — öffnet sich wie eine App, auch bei schwachem Netz.",

    "refine.title": "Getestet und nicht ganz richtig?",
    "refine.desc": "Verschiebe die Regler, deine Top 3 werden sofort neu berechnet.",
    "refine.control": "Kontrolle",
    "refine.power": "Power",
    "refine.comfort": "Komfort",
    "refine.cheaper": "Günstiger",
    "refine.less": "weniger",
    "refine.more": "mehr",
    "refine.reset": "Zurücksetzen",
    "current.title": "Welchen Schläger spielst du gerade?",
    "current.desc": "Wähle dein aktuelles Modell aus der Liste — wir zeigen dir, was sich mit deinem Top-Match konkret verbessern würde.",
    "current.knownTitle": "Dein Schläger im direkten Vergleich",
    "current.knownDesc": "Das ändert sich mit deinem Top-Match. Du kannst auch ein anderes Modell eingeben.",
    "current.placeholder": "z. B. Vertex oder AT10",
    "current.vsTop": name => `Dein aktueller Schläger → ${name}`,
    "current.priceDiff": diff => `Preisunterschied zum Top-Match: ${diff}.`,
    "current.notFound": "Modell nicht gefunden. Bitte aus den Vorschlägen wählen.",
    "browse.yourScore": "Für dein Profil",
    "browse.yourScoreHint": "Persönlicher Score auf Basis deines Tests",

    "meta.title": "Padel Racket Finder — finde deinen perfekten Schläger",
    "meta.desc": "Finde den Padel-Schläger, der am besten zu deinem Spiel, Niveau und Budget passt — mit echten Testwerten, Score-Aufschlüsselung und Profil-Analyse.",
    "hero.statRackets": "Schläger",
    "hero.statBrands": "Marken",
    "hero.statMatches": "mögliche Ergebnis-Profile",
    "bd.title": "So kommt der Score zustande",
    "bd.desc": n => `50 Punkte hätte ein durchschnittlicher Schläger für dein Profil (Mittel aus ${n} Modellen). Dazu kommen:`,
    "bd.style": "Rolle & Spielweise",
    "bd.wishes": "Deine Wünsche",
    "bd.level": "Niveau & Entwicklung",
    "bd.health": "Gelenkschonung",
    "bd.build": "Gewicht, Form & Kern",
    "bd.budget": "Budget",
    "bd.nogo": "No-Gos",
    "bd.nogoOk": "Keine No-Gos verletzt",
    "bd.current": "Vergleich zu deinem Schläger",
    "bd.refine": "Deine Regler",
    "card.noGoWarning": (list, count) => `<b>Achtung:</b> verletzt ${count > 1 ? "deine No-Gos" : "dein No-Go"} „${list}“ — es gibt aber kaum Alternativen, die sonst passen.`,
    "results.browseCta": "Schläger vergleichen (mit deinem Score)",
    "results.backToResults": "← Zurück zu deinem Ergebnis",
    "results.compareTop": "Top 3 vergleichen",
    "results.share": "Teilen",
    "results.altTitle": "Zwei starke Alternativen",
    "results.tipsTitle": "Auch interessant",
    "tip.cheaper": "Preis-Tipp",
    "tip.cheaperText": (score, diff) => `${score}/100 und rund ${diff} € günstiger als dein Top-Match.`,
    "tip.stretch": "Knapp über deinem Budget",
    "tip.stretchText": (score, diff) => `Würde mit ${score}/100 noch besser passen, liegt aber ${diff} € über deinem Limit.`,
    "tip.older": "Vorjahresmodell",
    "tip.olderText": (season, diff) => `Das Modell ${season} hat fast gleiche Testwerte und kostet rund ${diff} € weniger.`,
    "card.details": "Details",
    "detail.close": "Schließen",
    "detail.season": season => `Neu: Saison ${season}`,
    "detail.shape": "Kopfform",
    "detail.weight": "Gewicht",
    "detail.balance": "Balance",
    "detail.core": "Kern",
    "detail.level": "Niveau",
    "detail.similar": "Ähnliche Schläger",
    "detail.compareAdded": n => `Zum Vergleich hinzugefügt (${n} von 3)`,
    "detail.compareRemoved": "Aus dem Vergleich entfernt",
    "home.newTitle": season => `Neu für die Saison ${season}`,
    "home.newAll": n => `Alle ${n} Neuheiten ansehen`,
    "home.resumeQuiz": (step, total) => `Test fortsetzen (Frage ${step} von ${total})`,
    "browse.filterSeason": "Saison",
    "browse.allSeasons": "Alle Saisons",
    "browse.season": year => `Saison ${year}`,
    "browse.olderSeasons": "Älter / ohne Jahr",
    "browse.filterPrice": "Preis",
    "browse.allPrices": "Jeder Preis",
    "browse.maxPrice": price => `Bis ${price}`,
    "browse.sortNewest": "Neueste zuerst",
    "browse.sortComfort": "Komfort",
    "browse.sortForgiveness": "Fehlertoleranz",
    "browse.reset": "Filter zurücksetzen",
    "browse.more": n => `Mehr anzeigen (noch ${n})`,
    "browse.compareJump": "Vergleich ansehen ↓",
    "radar.aria": "Netzdiagramm: Kontrolle, Power, Sweet Spot, Komfort, Netzspiel, Defensive",
    "refine.aria": label => `Gewichtung ${label}`,
    "acc.title": "Zubehör, das zu deinem Profil passt",
    "acc.desc": "Ausgewählt anhand deiner Antworten — pro Kategorie das passendste Produkt.",
    "acc.why": "Passt, weil",
    "acc.cat.overgrip": "Griffband",
    "acc.cat.balls": "Bälle",
    "acc.cat.protector": "Rahmenschutz",
    "acc.cat.bag": "Tasche",
    "acc.cat.shoes": "Schuhe",
    "acc.cat.other": "Zubehör",
    "need.sweaty_hands": "du stark an den Händen schwitzt",
    "need.comfort_joints": "du Gelenkbeschwerden hast",
    "need.more_grip": "es dir mehr Halt am Griff gibt",
    "need.beginner": "es sich gut für den Einstieg eignet",
    "need.frequent_player": "du viel spielst",
    "need.frame_protection": "es deinen Rahmen vor Schäden schützt",
    "need.travel_storage": "du deinen Schläger oft mitnimmst",
    "need.court_grip_footwear": "du auf dem Platz sicheren Halt brauchst",
    "reason.maneuver": "schnelles Handling",
    "reason.effect": "viel Effet",
    "reason.forgiveness": "einen großen Sweet Spot",
    "duel.clear": "Klar",
    "duel.rather": "Eher",
    "duel.both": "Beides gleich",
    "edit.label": "Antwort ändern",
    "edit.cancel": "Abbrechen",
    "edit.save": "Übernehmen",
    "live.title": "Gerade vorn. Jede Antwort rechnet neu.",
    "current.none": "Ich habe noch keinen",
    "current.noneHint": "Wir suchen ohne Vergleich",
    "current.other": "Meiner steht nicht in der Liste",
    "current.otherHint": "Wir fragen trotzdem, was dich an ihm stört",
    "check.solid": "Stabiles Ergebnis",
    "check.fair": "Recht stabiles Ergebnis",
    "check.close": "Knappes Ergebnis",
    "check.pivots": "Am meisten hängt es an:",
    "spec.title": "Dein Schläger-Steckbrief",
    "spec.desc": "Diese Werte passen zu deinen Antworten. Damit kannst du auch in jedem anderen Shop suchen.",
    "spec.ideal": "Ideal für dich",
    "spec.to": "bis",
    "spec.or": "oder",
    "spec.neutral": "deine Antworten verlangen hier kein Extrem",
    "spec.gap0": "passt",
    "spec.gap1": "fast",
    "spec.gap2": "weicht ab",
    "answers.title": "Deine Antworten",
    "answers.desc": "Ansehen und einzeln ändern, ohne den Test zu wiederholen",
    "answers.change": "Ändern",
    "test.title": "So testest du ihn vor dem Kauf",
    "test.desc": "Zahlen ersetzen kein Probespiel. Frag im Club oder beim Händler nach einem Testschläger.",
    "test.volleys": "20 schnelle Volleys am Netz",
    "test.volleysText": "Kommst du rechtzeitig hinter den Ball? Wenn nicht, ist er dir zu schwer oder zu kopflastig.",
    "test.offCentre": "10 Bälle absichtlich neben der Mitte",
    "test.offCentreText": "Kommen sie trotzdem sauber übers Netz, ist der Sweet Spot groß genug für dich.",
    "test.overhead": "10 Bandejas oder Smashes",
    "test.overheadText": "Bleibt die Richtung stabil, wenn du durchziehst? Der Schläger sollte dich nicht mitreißen.",
    "test.arm": "30 Minuten am Stück spielen",
    "test.armText": "Achte auf Unterarm und Schulter, auch am nächsten Morgen. Im Zweifel nimm den leichteren.",
    "method.title": "Wie verlässlich ist diese Empfehlung?",
    "con.label": "Achte auf:",
    "con.none": "In den Daten finden wir keinen klaren Nachteil für dich.",
    "con.hard": "Der Kern ist härter als ideal für dich",
    "con.soft": "Der Kern ist weicher, als du es magst",
    "con.head": "Kopfform und Balance sind anspruchsvoller als ideal für dich",
    "con.level": "Der Shop stuft ihn für Fortgeschrittene ein",
    "check.text": (kept, tested, name) => `Wir haben jede deiner Antworten einzeln um eine Stufe verschoben. In ${kept} von ${tested} Fällen bleibt der ${name} unter deinen Top 3.`,
    "check.tie": name => `Der ${name} liegt praktisch gleichauf, da dürfen Preis und Optik entscheiden.`,
    "answers.sameTop": name => `Neu berechnet. ${name} bleibt vorn.`,
    "answers.newTop": name => `Neu berechnet. Jetzt vorn: ${name}`,
    "spec.because": list => `weil ${list}`,
    "reason.lightWeight": weight => `armschonende ${weight} g`,
    "con.unsolved": (complaint, name) => `„${complaint}“ löst er gegenüber deinem ${name} nicht`,
    "con.loss": (label, diff, name) => `Er hat ${diff} Punkte weniger ${label} als dein ${name}`,
    "con.stat": (label, value) => `${label} ist mit ${value}/10 nicht seine Stärke, dir aber wichtig`,
    "con.heavy": (weight, range) => `Mit ${weight} g ist er schwerer als dein Zielgewicht (${range})`,
    "con.light": (weight, range) => `Mit ${weight} g ist er leichter als dein Zielgewicht (${range})`,
    // Why a target moved: [towards lighter / rounder / softer, towards heavier / more head-heavy / harder]
    "why.arm": ["dein Arm die Belastung spürt", "du Gewicht im Schläger magst"],
    "why.joints": ["du Beschwerden hast", ""],
    "why.injuryDetail": ["die betroffene Stelle Schonung braucht", ""],
    "why.level": ["du noch im Aufbau bist", "du auf hohem Niveau spielst"],
    "why.technique": ["du oft neben der Mitte triffst", "du sauber triffst"],
    "why.position": ["deine Rolle Kontrolle und Tempo verlangt", "du Punkte über Kopf beendest"],
    "why.swing": ["du kurz und locker schlägst", "du selbst viel Tempo mitbringst"],
    "why.frequency": ["du viel spielst", ""],
    "why.duelPower": ["dir Kontrolle wichtiger ist", "dir Power wichtiger ist"],
    "why.duelFeel": ["du es weich magst", "du es direkt magst"],
    "why.duelSpeed": ["du es wendig magst", "du es stabil magst"],
    "why.dislikes": ["dich das an deinem jetzigen Schläger stört", ""],
    "why.weightPref": ["du es so angegeben hast", "du es so angegeben hast"],
    "why.shapePreference": ["du es so angegeben hast", "du es so angegeben hast"],
    "why.balanceFeel": ["du es so angegeben hast", "du es so angegeben hast"],
    "method.points": [
      "Die Testwerte stammen von einem Händler. Das sind Einschätzungen, keine Messungen. Deshalb zählen bei uns auch Gewicht, Kopfform und Kernhärte.",
      "Zur Kontrolle haben wir 59 Schläger aus dem Finder mit <a href=\"https://twu.tennis-warehouse.com/learning_center/padel/padelspecs.php\" target=\"_blank\" rel=\"noopener\">Labormessungen der Tennis Warehouse University</a> verglichen. Wer Beschwerden angibt, bekommt auch laut Messung leichtere und weichere Schläger. Die Angaben zur Balance passten kaum zu den Messungen und zählen deshalb am wenigsten.",
      "Der Schläger macht weniger aus, als die Werbung sagt: Bei der Power liegen die meisten Modelle laut <a href=\"https://twu.tennis-warehouse.com/learning_center/padel/racketpower.php\" target=\"_blank\" rel=\"noopener\">Laborstudie</a> nur 5 bis 7 Prozent auseinander. Wichtiger ist, wie schnell du ihn schwingen kannst.",
      "Einzelne Schläger weichen vom angegebenen Gewicht ab, in unserem Vergleich bei 11 von 59 um mehr als 10 Gramm. Im Laden kurz wiegen lohnt sich.",
      "Bei Beschwerden steht das Gewicht an erster Stelle, weil in einer <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC9779620/\" target=\"_blank\" rel=\"noopener\">Befragung von 950 Amateuren</a> Schläger ab 350 Gramm etwas häufiger mit Verletzungen am Oberkörper zusammenfielen. Der Zusammenhang war schwach. Bei anhaltenden Schmerzen geh bitte zum Arzt."
    ]
  },
  en: {
    "hero.badge": "Padel Racket Finder",
    "hero.title1": "Find your",
    "hero.title2": "perfect racket",
    "hero.desc": "A short test about your game, your arm and your budget. Then you know which racket fits and why.",
    "hero.cta": "Start test",
    "hero.meta": "Quick or Pro · independent · personal matching",
    "mode.badge": "Choose your test",
    "mode.title": "Quick or Pro?",
    "mode.desc": "Both tests use the same rackets and the same maths. The Pro test also asks for preferences.",
    "mode.quickTitle": "Quick Test",
    "mode.quickMeta": "13–16 questions · about 3 min",
    "mode.quickDesc": "Only asks about your game. You don't need to know anything about rackets.",
    "mode.quickCta": "Start Quick Test →",
    "mode.proTitle": "Pro Test",
    "mode.proMeta": "20–23 questions · about 5 min",
    "mode.proDesc": "Adds your preferences on head shape, weight, balance and brands, plus no-gos. Good if you already know rackets.",
    "mode.proCta": "Start Pro Test →",
    "mode.back": "← Back",
    "q.back": "← Back",
    "q.next": "Next →",
    "q.multiTag": " · multiple choice",
    "q.frage": "Question",
    "results.title": "Your match",
    "results.desc": n => `Your profile compared with all ${n} rackets in the finder.`,
    "analysis.title": "Your profile and your match",
    "analysis.desc": "Solid: what you asked for. Dashed: what your top match delivers.",
    "analysis.legendUser": "Your profile",
    "radar.control": "Control",
    "radar.power": "Power",
    "radar.forgiveness": "Sweet spot",
    "radar.comfort": "Comfort",
    "radar.net": "Net play",
    "radar.defense": "Defense",
    "stat.control": "Control",
    "stat.power": "Power",
    "stat.forgiveness": "Forgiveness",
    "stat.comfort": "Comfort",
    "stat.maneuver": "Handling",
    "stat.effect": "Spin",
    "stat.weight": "Weight",
    "card.rank": n => n === 1 ? "Top match" : `Rank ${n}`,
    "card.priceLabel": "Price",
    "card.priceText": `As of ${DATA_DATE.en}. Prices can change.`,
    "card.overBudget": "Above your budget: there aren't enough matching models in your price range.",
    "card.buy": "View in shop ↗",
    "card.moreShops": "Compare prices:",
    "card.source": "Test scores &amp; data: padelreference.com",
    "notice": n => `<b>Note:</b> All ${n} rackets, their specs, test scores (power, control, comfort, handling, spin, forgiveness), prices and links come from padelreference.com (as of ${DATA_DATE.en}). Net play and defense values are derived from those scores. Prices and availability can change. The extra links to idealo.de, Padel-Point.de and Tennis-Point.de are automatic shop searches by model name, not verified product pages — please check the listing matches the model before buying.`,
    "restart": "Restart test",
    "and": "and",
    "reasonFallback": "This racket scores best overall across all your answers.",
    "reasonTemplate": list => `Fits you because it brings ${list}.`,
    "reasonBrand": brand => ` It's also from your preferred brand, ${brand}.`,
    "reason.control": "excellent control",
    "reason.power": "plenty of power",
    "reason.comfort": "high comfort",
    "reason.shape": shape => `the ${shape} you wanted`,
    "reason.vsCurrent": (label, diff, name) => `${diff} ${diff === 1 ? "point" : "points"} more ${label.toLowerCase()} than your ${name}`,
    "reason.lighterThanCurrent": (diff, name) => `${diff} g less weight than your ${name}`,
    "reason.cheaperThanCurrent": (diff, name) => `about €${diff} savings compared to your ${name}`,
    "alt.template": parts => `Compared to your top match: ${parts}.`,
    "alt.fallback": "Very similar profile to your top match — a good alternative if the first model isn't available.",
    "alt.more": list => `more ${list}`,
    "alt.less": (list, hasMore) => `${hasMore ? "but " : ""}less ${list}`,
    "alt.cheaper": diff => `about €${diff} cheaper`,
    "alt.pricier": diff => `about €${diff} pricier`,
    "alt.shape": (a, b) => `${a} shape instead of ${b}`,
    "player.typeTitle": name => `Your player type: ${name}`,
    "player.stageLabel": "Progress stage",
    "player.nextStep": "Next step:",
    "player.strengths": "Your strengths",
    "player.focus": "Your focus areas",
    "player.noFocus": "None given",
    "player.tips": "Training tips for you",
    "player.ideas": "Ideas",
    "shape.Round": "Round",
    "shape.Teardrop": "Teardrop",
    "shape.Diamond": "Diamond",
    "shapePhrase.Round": "round shape",
    "shapePhrase.Teardrop": "teardrop shape",
    "shapePhrase.Diamond": "diamond shape",
    "balance.Low": "handle-light",
    "balance.Medium": "balanced",
    "balance.High": "head-heavy",
    "feel.Flexible / Comfort": "soft",
    "feel.Hybrid / Intermediate": "medium",
    "feel.Stiff / Power": "hard",
    "level.Beginner": "Beginner",
    "level.Intermediate": "Mid-range",
    "level.Advanced": "Advanced/\u200bPro",
    "coreText": feel => `${feel} core`,
    "lang.toggle": "Switch language",
    "share.invalid": "This link is invalid or incomplete.",
    "share.copyFailed": "Couldn't copy — please copy the link manually.",
    "restartShared": "Take the test yourself →",
    "invite.ownTest": "Now take the full test yourself →",
    "current.matched": name => `Found: ${name}`,

    "share.copiedLink": "Link copied",
    "share.native": "My Padel Racket Fit",

    "history.title": "Your progress",
    "history.vsLast": date => `Compared to your test on ${date}:`,
    "history.sameTop": "Same top match as last time.",
    "history.newTop": (from, to) => `New top match: ${from} → ${to}.`,
    "history.statChange": (label, from, to) => `${label} ${from} → ${to}`,
    "history.noChange": "No change since your last test.",
    "history.clear": "Clear history",

    "invite.badge": "Doubles check invite",
    "invite.title": "You've been invited",
    "invite.desc": "A friend sent you their padel profile check. Take the short check and see how well you match up as a doubles pair.",
    "invite.start": "Start check",
    "partner.stepLabel": "Partner question",
    "partner.resultTitle": "Your team profile",
    "partner.you": "You",
    "partner.partner": "Partner",
    "partner.partnerTop": "Top match for your partner",
    "partner.yourTop": "Your top match",
    "partner.restart": "Restart partner check",
    "compat.bothNet": "You both prefer the net — agree on who falls back when needed, or your backcourt coverage stays open.",
    "compat.bothBack": "You both prefer staying back — take turns pushing up to the net, or you'll be missing pressure up front.",
    "compat.complementary": "Strong role split: one of you covers the net, the other covers defense from the back — a doubles classic.",
    "compat.balanced": "You're both flexible — agree beforehand on who takes which side/position on a given rally.",
    "compat.powerControl": "Good complement: one of you brings more power, the other more control — use that deliberately when finishing points.",

    "browse.link": "Compare rackets",
    "browse.badge": "Racket database",
    "browse.title": n => `All ${n} rackets`,
    "browse.desc": "Search, filter, open the details and compare up to 3 rackets side by side.",
    "browse.searchPlaceholder": "Search model or brand…",
    "browse.filterShape": "Shape",
    "browse.filterBrand": "Brand",
    "browse.filterLevel": "Level",
    "browse.allShapes": "All shapes",
    "browse.allBrands": "All brands",
    "browse.allLevels": "All levels",
    "browse.sortBy": "Sort by",
    "browse.sortControl": "Control",
    "browse.sortPower": "Power",
    "browse.sortPriceAsc": "Price: low to high",
    "browse.sortPriceDesc": "Price: high to low",
    "browse.compareAdd": "+ Compare",
    "browse.compareRemove": "− Remove",
    "browse.compareFull": "Max. 3 selected",
    "browse.compareBarText": n => `${n} of 3 selected to compare`,
    "browse.compareTitle": "Comparison",
    "browse.compareClear": "Clear selection",
    "browse.noResults": "No rackets found — adjust your filters.",
    "browse.back": "← Back to home",
    "browse.resultsCount": n => `${n} ${n === 1 ? "racket" : "rackets"}`,

    "pwa.installTitle": "Install app",
    "pwa.installDesc": "Save to your home screen — opens like an app, even on a weak connection.",

    "refine.title": "Tried it and not quite right?",
    "refine.desc": "Move the sliders and your top 3 recalculate instantly.",
    "refine.control": "Control",
    "refine.power": "Power",
    "refine.comfort": "Comfort",
    "refine.cheaper": "Cheaper",
    "refine.less": "less",
    "refine.more": "more",
    "refine.reset": "Reset",
    "current.title": "Which racket do you play right now?",
    "current.desc": "Pick your current model from the list — we'll show you exactly what would improve with your top match.",
    "current.knownTitle": "Your racket side by side",
    "current.knownDesc": "This is what changes with your top match. You can also type another model.",
    "current.placeholder": "e.g. Vertex or AT10",
    "current.vsTop": name => `Your current racket → ${name}`,
    "current.priceDiff": diff => `Price difference to your top match: ${diff}.`,
    "current.notFound": "Model not found. Please pick one from the suggestions.",
    "browse.yourScore": "For your profile",
    "browse.yourScoreHint": "Personal score based on your test",

    "meta.title": "Padel Racket Finder — find your perfect racket",
    "meta.desc": "Find the padel racket that best fits your game, level and budget — with real test scores, a score breakdown and a player profile analysis.",
    "hero.statRackets": "rackets",
    "hero.statBrands": "brands",
    "hero.statMatches": "possible result profiles",
    "bd.title": "How the score adds up",
    "bd.desc": n => `An average racket would score 50 for your profile (mean of ${n} models). On top of that:`,
    "bd.style": "Role & playing style",
    "bd.wishes": "Your wishes",
    "bd.level": "Level & development",
    "bd.health": "Joint friendliness",
    "bd.build": "Weight, shape & core",
    "bd.budget": "Budget",
    "bd.nogo": "No-gos",
    "bd.nogoOk": "No-gos respected",
    "bd.current": "Compared to your racket",
    "bd.refine": "Your sliders",
    "card.noGoWarning": (list, count) => `<b>Heads-up:</b> breaks your ${count > 1 ? "no-gos" : "no-go"} "${list}" — but hardly any alternatives fit otherwise.`,
    "results.browseCta": "Compare rackets (with your score)",
    "results.backToResults": "← Back to your result",
    "results.compareTop": "Compare top 3",
    "results.share": "Share",
    "results.altTitle": "Two strong alternatives",
    "results.tipsTitle": "Also worth a look",
    "tip.cheaper": "Value pick",
    "tip.cheaperText": (score, diff) => `${score}/100 and about €${diff} cheaper than your top match.`,
    "tip.stretch": "Just above your budget",
    "tip.stretchText": (score, diff) => `Would fit even better at ${score}/100, but costs €${diff} more than your limit.`,
    "tip.older": "Previous season",
    "tip.olderText": (season, diff) => `The ${season} model has almost the same ratings and costs about €${diff} less.`,
    "card.details": "Details",
    "detail.close": "Close",
    "detail.season": season => `New: ${season} season`,
    "detail.shape": "Shape",
    "detail.weight": "Weight",
    "detail.balance": "Balance",
    "detail.core": "Core",
    "detail.level": "Level",
    "detail.similar": "Similar rackets",
    "detail.compareAdded": n => `Added to comparison (${n} of 3)`,
    "detail.compareRemoved": "Removed from comparison",
    "home.newTitle": season => `New for the ${season} season`,
    "home.newAll": n => `See all ${n} new models`,
    "home.resumeQuiz": (step, total) => `Continue test (question ${step} of ${total})`,
    "browse.filterSeason": "Season",
    "browse.allSeasons": "All seasons",
    "browse.season": year => `${year} season`,
    "browse.olderSeasons": "Older / no year",
    "browse.filterPrice": "Price",
    "browse.allPrices": "Any price",
    "browse.maxPrice": price => `Up to ${price}`,
    "browse.sortNewest": "Newest first",
    "browse.sortComfort": "Comfort",
    "browse.sortForgiveness": "Forgiveness",
    "browse.reset": "Reset filters",
    "browse.more": n => `Show more (${n} left)`,
    "browse.compareJump": "View comparison ↓",
    "radar.aria": "Radar chart: control, power, sweet spot, comfort, net play, defense",
    "refine.aria": label => `Weighting ${label}`,
    "acc.title": "Accessories that fit your profile",
    "acc.desc": "Picked from your answers — the best-fitting product per category.",
    "acc.why": "Fits because",
    "acc.cat.overgrip": "Overgrip",
    "acc.cat.balls": "Balls",
    "acc.cat.protector": "Frame protection",
    "acc.cat.bag": "Bag",
    "acc.cat.shoes": "Shoes",
    "acc.cat.other": "Accessory",
    "need.sweaty_hands": "your hands sweat a lot",
    "need.comfort_joints": "you have joint discomfort",
    "need.more_grip": "it gives you more grip",
    "need.beginner": "it suits beginners",
    "need.frequent_player": "you play a lot",
    "need.frame_protection": "it protects your frame",
    "need.travel_storage": "you often carry your racket around",
    "need.court_grip_footwear": "you need secure footing on court",
    "reason.maneuver": "quick handling",
    "reason.effect": "plenty of spin",
    "reason.forgiveness": "a large sweet spot",
    "duel.clear": "Clearly",
    "duel.rather": "Rather",
    "duel.both": "Both equally",
    "edit.label": "Change answer",
    "edit.cancel": "Cancel",
    "edit.save": "Apply",
    "live.title": "In the lead right now. Every answer recalculates.",
    "current.none": "I don't have one yet",
    "current.noneHint": "We search without a comparison",
    "current.other": "Mine is not in the list",
    "current.otherHint": "We still ask what bothers you about it",
    "check.solid": "Solid result",
    "check.fair": "Fairly solid result",
    "check.close": "Close result",
    "check.pivots": "It depends most on:",
    "spec.title": "Your racket profile",
    "spec.desc": "These values follow from your answers. You can use them to search in any other shop too.",
    "spec.ideal": "Ideal for you",
    "spec.to": "to",
    "spec.or": "or",
    "spec.neutral": "nothing in your answers asks for an extreme here",
    "spec.gap0": "fits",
    "spec.gap1": "close",
    "spec.gap2": "differs",
    "answers.title": "Your answers",
    "answers.desc": "Review and change single answers without taking the test again",
    "answers.change": "Change",
    "test.title": "How to try it before you buy",
    "test.desc": "Numbers don't replace a test session. Ask your club or shop for a demo racket.",
    "test.volleys": "20 fast volleys at the net",
    "test.volleysText": "Do you get behind the ball in time? If not, it is too heavy or too head-heavy for you.",
    "test.offCentre": "10 balls off-centre on purpose",
    "test.offCentreText": "If they still clear the net, the sweet spot is big enough for you.",
    "test.overhead": "10 bandejas or smashes",
    "test.overheadText": "Does the direction hold when you swing through? The racket should not pull you along.",
    "test.arm": "30 minutes without a break",
    "test.armText": "Pay attention to your forearm and shoulder, also the next morning. If in doubt, take the lighter one.",
    "method.title": "How reliable is this recommendation?",
    "con.label": "Watch out for:",
    "con.none": "The data shows no clear downside for you.",
    "con.hard": "The core is harder than ideal for you",
    "con.soft": "The core is softer than you like",
    "con.head": "Shape and balance are more demanding than ideal for you",
    "con.level": "The shop rates it for advanced players",
    "check.text": (kept, tested, name) => `We moved each of your answers by one step, one at a time. In ${kept} of ${tested} cases the ${name} stays in your top 3.`,
    "check.tie": name => `The ${name} is practically level with it, so price and looks may decide.`,
    "answers.sameTop": name => `Recalculated. ${name} stays in front.`,
    "answers.newTop": name => `Recalculated. Now in front: ${name}`,
    "spec.because": list => `because ${list}`,
    "reason.lightWeight": weight => `an arm-friendly ${weight} g`,
    "con.unsolved": (complaint, name) => `It does not solve “${complaint}” compared to your ${name}`,
    "con.loss": (label, diff, name) => `It has ${diff} points less ${label.toLowerCase()} than your ${name}`,
    "con.stat": (label, value) => `${label} (${value}/10) is not its strength, but it matters to you`,
    "con.heavy": (weight, range) => `At ${weight} g it is heavier than your target weight (${range})`,
    "con.light": (weight, range) => `At ${weight} g it is lighter than your target weight (${range})`,
    "why.arm": ["your arm feels the load", "you like some weight in a racket"],
    "why.joints": ["you have discomfort", ""],
    "why.injuryDetail": ["the affected area needs care", ""],
    "why.level": ["you are still building your game", "you play at a high level"],
    "why.technique": ["you often miss the middle", "you hit cleanly"],
    "why.position": ["your role asks for control and speed", "you finish points overhead"],
    "why.swing": ["you hit short and relaxed", "you bring a lot of pace yourself"],
    "why.frequency": ["you play a lot", ""],
    "why.duelPower": ["control matters more to you", "power matters more to you"],
    "why.duelFeel": ["you like it soft", "you like it direct"],
    "why.duelSpeed": ["you like it quick", "you like it stable"],
    "why.dislikes": ["that bothers you about your current racket", ""],
    "why.weightPref": ["you asked for it", "you asked for it"],
    "why.shapePreference": ["you asked for it", "you asked for it"],
    "why.balanceFeel": ["you asked for it", "you asked for it"],
    "method.points": [
      "The ratings come from a retailer. They are assessments, not measurements. That is why weight, head shape and core hardness count as well.",
      "As a check we compared 59 rackets from the finder with <a href=\"https://twu.tennis-warehouse.com/learning_center/padel/padelspecs.php\" target=\"_blank\" rel=\"noopener\">lab measurements by Tennis Warehouse University</a>. Players who report discomfort get rackets that are lighter and softer by measurement too. The balance labels hardly matched the measurements, so they count the least.",
      "The racket matters less than the ads say: according to a <a href=\"https://twu.tennis-warehouse.com/learning_center/padel/racketpower.php\" target=\"_blank\" rel=\"noopener\">lab study</a>, most models are only 5 to 7 percent apart in power. How fast you can swing it matters more.",
      "Single rackets differ from their stated weight, in our comparison 11 out of 59 by more than 10 grams. It pays to weigh one in the shop.",
      "With discomfort, weight comes first, because in a <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC9779620/\" target=\"_blank\" rel=\"noopener\">survey of 950 amateurs</a> rackets of 350 grams or more went along with upper-body injuries slightly more often. The link was weak. Please see a doctor if pain persists."
    ]
  }
};

function t(key, ...args) {
  const entry = UI[LANG][key];
  if (typeof entry === "function") {
    return args.length ? entry(...args) : entry;
  }
  return entry;
}

// Question structure is language-independent; text is resolved via QUESTION_TEXT[LANG][id]
const QUICK_QUESTION_DEFS = [
  { id: "level", opts: ["A", "B", "C", "D", "E"], ordered: true },
  { id: "technique", opts: ["A", "B", "C", "D"], ordered: true },
  { id: "currentRacket", racketSearch: true },
  { id: "dislikes", multi: true, exclusive: ["I"], showIf: () => hasRacket(), opts: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], needsKnownRacket: ["H"] },
  { id: "likes", multi: true, exclusive: ["F"], showIf: () => hasRacket(), opts: ["A", "B", "C", "D", "E", "F"], needsKnownRacket: ["E"] },
  { id: "position", opts: ["A", "B", "C", "D"], ordered: true },
  { id: "weakness", multi: true, exclusive: ["H"], opts: ["A", "B", "E", "F", "I", "H"] },
  { id: "swing", opts: ["A", "B", "C"], ordered: true },
  { id: "arm", opts: ["A", "B", "C", "D"], ordered: true },
  { id: "joints", opts: ["A", "B", "C"], ordered: true },
  { id: "injuryDetail", multi: true, showIf: () => ["B", "C"].includes(getAnswer("joints")), opts: ["A", "B", "C"] },
  { id: "frequency", opts: ["A", "B", "C", "D"], ordered: true },
  { id: "duelPower", duel: true },
  { id: "duelFeel", duel: true },
  { id: "duelSpeed", duel: true },
  { id: "budget", opts: ["A", "B", "C", "D", "E", "F"], ordered: true }
];

// The partner check is a quick standalone profile, so it skips the questions with follow-ups
const PARTNER_QUESTION_DEFS = QUICK_QUESTION_DEFS.filter(q => !["currentRacket", "dislikes", "likes", "injuryDetail", "frequency"].includes(q.id));

// Only asks for things you can answer if you already know rackets
const PRO_EXTRA_QUESTION_DEFS = [
  { id: "shapePreference", opts: ["A", "B", "C", "D"] },
  { id: "weightPref", opts: ["A", "B", "C", "D"] },
  { id: "balanceFeel", opts: ["A", "B", "C", "D"] },
  { id: "noGos", multi: true, exclusive: ["F"], opts: ["A", "B", "C", "D", "E", "F"] },
  { id: "growth", opts: ["A", "B", "C"], ordered: true },
  { id: "brand", multi: true, exclusive: ["A"], opts: ["A", "B", "C", "D", "E", "F", "G"] },
  { id: "budgetFlex", opts: ["A", "B", "C"], ordered: true }
];

// Earlier versions asked for importance on four sliders. Old share links and saved results still carry them.
const LEGACY_QUESTION_DEFS = ["power", "control", "forgive", "comfort"].map(id => ({ id, range: true }));

// "Label|small print" for options, "short" is the name of a question in the answer list
const QUESTION_TEXT = {
  de: {
    level: { short: "Niveau", title: "Was trifft auf dein Spiel zu?", hint: "Nimm die Stufe, die du im Match wirklich spielst, nicht deinen besten Tag. Im Zweifel die niedrigere.", opts: { A: "Ich fange gerade an|Playtomic etwa 0–1", B: "Ruhige Ballwechsel klappen, bei Tempo wird es schwierig|Playtomic etwa 1,5–2", C: "Ich kann die meisten Schläge, mache aber noch viele Fehler|Playtomic etwa 2,5–3,5", D: "Ich spiele mit Tempo und setze den Ball dahin, wo ich will|Playtomic etwa 4–4,5", E: "Ich spiele auf hohem Niveau, auch in Liga oder Turnieren|Playtomic ab 5" } },
    technique: { short: "Treffsicherheit", title: "Wie oft triffst du den Ball mitten auf dem Schläger?", hint: "Denk an ein normales Match. Wer oft neben der Mitte trifft, braucht einen größeren Sweet Spot, also eine größere Zone für saubere Treffer.", opts: { A: "Eher selten, viele Bälle sterben ab", B: "Ungefähr jeden zweiten", C: "Meistens", D: "Fast immer, auch unter Druck" } },
    currentRacket: { short: "Jetziger Schläger", title: "Welchen Schläger spielst du gerade?", hint: "Dein jetziger Schläger ist der beste Vergleich: Was dir daran fehlt, soll der neue besser machen." },
    dislikes: { short: "Stört dich", title: "Was stört dich an deinem jetzigen Schläger?", hint: "Wähle alles, was zutrifft. Wir suchen Schläger, die genau hier besser sind.", opts: { A: "Zu wenig Power", B: "Zu wenig Kontrolle", C: "Zu hart, zu viele Vibrationen", D: "Zu schwer", E: "Zu träge, zu kopflastig", F: "Sweet Spot zu klein", G: "Zu wenig Effet", H: "Zu teuer, der nächste soll günstiger sein", I: "Nichts, ich will etwas Neues" } },
    likes: { short: "Soll bleiben", title: "Was soll auf jeden Fall so bleiben?", hint: "Schläger, die hier schlechter sind als dein jetziger, rutschen nach unten.", opts: { A: "Die Kontrolle", B: "Die Power", C: "Der Komfort", D: "Die Wendigkeit", E: "Die Kopfform", F: "Nichts Bestimmtes" } },
    position: { short: "Rolle", title: "Welche Rolle spielst du im Doppel?", hint: "Davon hängt ab, ob dein Schläger eher präzise, schnell oder kraftvoll sein soll.", opts: { A: "Ich halte hinten den Ball im Spiel und warte auf Fehler", B: "Mal hinten, mal vorne, je nach Partner", C: "Ich mache am Netz Druck mit Volleys", D: "Ich beende Punkte mit Smash und Víbora" } },
    weakness: { short: "Punktverluste", title: "Wo lässt du gerade Punkte liegen?", hint: "Am besten nur die ein oder zwei wichtigsten. Wir suchen einen Schläger, der genau dort hilft.", opts: { A: "Meine Smashes gehen nicht durch", B: "Meine Bälle fliegen zu lang oder ins Aus", E: "Am Netz bin ich zu spät dran", F: "Von hinten bekomme ich den Ball nicht lang genug raus", I: "Bei Bandeja und Víbora fehlt mir Effet", H: "Nichts davon" }, tags: { A: "Smash", B: "Länge und Genauigkeit", E: "Tempo am Netz", F: "Verteidigung von hinten", I: "Effet" } },
    swing: { short: "Schwung", title: "Woher kommt das Tempo in deinen Schlägen?", hint: "Balltempo entsteht vor allem durch deinen Schwung. Wer viel davon mitbringt, braucht vom Schläger eher Kontrolle. Wer kurz schlägt, profitiert von einem, der leicht zu beschleunigen ist.", opts: { A: "Ich schlage kurz und locker, der Schläger soll mithelfen", B: "Von beidem etwas", C: "Ich schwinge lang und schnell, das Tempo bringe ich selbst mit" } },
    arm: { short: "Schlagarm", title: "Wie fühlt sich dein Schlagarm nach 90 Minuten an?", hint: "Daraus leiten wir dein Zielgewicht ab. Körpergröße oder Gewicht musst du dafür nicht angeben.", opts: { A: "Schwer und müde, ich werde langsamer", B: "Ich merke ihn, aber es geht", C: "Ganz normal", D: "Frisch, ich mag Gewicht im Schläger" } },
    joints: { short: "Beschwerden", title: "Hast du Beschwerden in Ellenbogen, Handgelenk oder Schulter?", hint: "Dann suchen wir zuerst leichtere und danach weichere Schläger. Einen Arztbesuch ersetzt das nicht.", opts: { A: "Nein", B: "Manchmal, eher leicht", C: "Ja, regelmäßig" } },
    injuryDetail: { short: "Betroffene Stelle", title: "Wo sitzen die Beschwerden?", hint: "Bei der Schulter achten wir stärker auf wenig Kopflast, bei Ellenbogen und Handgelenk stärker auf einen weichen Kern.", opts: { A: "Ellenbogen", B: "Handgelenk", C: "Schulter" } },
    frequency: { short: "Spielzeit", title: "Wie oft spielst du?", hint: "Viel Spielzeit belastet den Arm stärker. Dann zählt Komfort für uns mehr.", opts: { A: "Ein paar Mal im Monat oder seltener", B: "Etwa 1x pro Woche", C: "2–3x pro Woche", D: "4x pro Woche oder öfter" } },
    duelPower: { short: "Power oder Kontrolle", title: "Was ist dir wichtiger?", hint: "Beides zugleich geht selten. Tippe auf den Punkt, der zu dir passt.", left: "Power|Smashes sollen durchgehen, auch wenn mal einer zu lang wird", right: "Kontrolle|Bälle sollen landen, wo ich hinziele, auch wenn sie langsamer sind" },
    duelFeel: { short: "Weich oder direkt", title: "Wie soll sich der Treffer anfühlen?", hint: "Reine Gefühlssache: Messungen zeigen, dass ein harter Kern den Ball kaum schneller macht.", left: "Weich und gedämpft|Angenehm für den Arm, dafür etwas indirekter", right: "Hart und direkt|Klare Rückmeldung bei jedem Treffer, dafür mehr Vibration" },
    duelSpeed: { short: "Wendig oder stabil", title: "Wie soll der Schläger in der Hand liegen?", hint: "Ein leichter Schläger ist schneller am Ball, ein schwerer lässt sich beim Treffer weniger wegdrücken.", left: "Leicht und wendig|Schnelle Reaktionen am Netz, weniger Wucht", right: "Schwer und stabil|Mehr Masse hinter dem Ball, dafür träger" },
    budget: { short: "Budget", title: "Was ist dein maximales Budget?", hint: "Schläger über deinem Limit landen nicht in den Top 3, solange genug passende darunter liegen.", opts: { A: "Unter 100 €", B: "100–130 €", C: "130–150 €", D: "150–180 €", E: "180–220 €", F: "220 €+" } },
    shapePreference: { short: "Kopfform", title: "Hast du eine Lieblings-Kopfform?", hint: "Rund verzeiht am meisten. Teardrop liegt in der Mitte. Diamond bringt mehr Wucht über Kopf, verzeiht aber weniger.", opts: { A: "Rund", B: "Teardrop", C: "Diamond", D: "Nein, entscheidet ihr" } },
    weightPref: { short: "Wunschgewicht", title: "Weißt du schon, welches Gewicht dir liegt?", hint: "Ohne Angabe nehmen wir das Zielgewicht aus deinen Antworten.", opts: { A: "Leicht, unter 358 g", B: "Mittel, 358–365 g", C: "Schwer, über 365 g", D: "Nein, entscheidet ihr" } },
    balanceFeel: { short: "Balance", title: "Welche Balance magst du?", hint: "Grifflastig fühlt sich wendiger an, kopflastig bringt mehr Schwung in den Smash.", opts: { A: "Grifflastig", B: "Ausgewogen", C: "Kopflastig", D: "Nein, entscheidet ihr" } },
    noGos: { short: "No-Gos", title: "Gibt es etwas, das du auf keinen Fall willst?", hint: "Solche Schläger tauchen nur auf, wenn wirklich nichts anderes passt.", opts: { A: "Keine Diamond-Form", B: "Nichts über 365 g", C: "Kein harter Kern", D: "Nicht kopflastig", E: "Keine reinen Einsteiger-Modelle", F: "Keine No-Gos" } },
    growth: { short: "Mitwachsen", title: "Soll der Schläger zu heute passen oder mitwachsen?", hint: "Ein Schläger zum Hineinwachsen ist anspruchsvoller. Das lohnt sich nur, wenn du viel spielst oder trainierst.", opts: { A: "Er soll zu meinem Spiel von heute passen", B: "Eine gute Mitte", C: "Er soll mitwachsen, ich trainiere viel" } },
    brand: { short: "Marken", title: "Hast du Lieblingsmarken?", hint: "Passende Modelle bekommen einen kleinen Bonus. Was zu deinem Spiel passt, zählt mehr.", opts: { A: "Nein", B: "NOX", C: "Bullpadel", D: "HEAD", E: "Adidas", F: "Babolat", G: "Andere" } },
    budgetFlex: { short: "Spielraum", title: "Darf es für einen besser passenden Schläger etwas mehr sein?", hint: "Dann heben wir dein Limit um diesen Betrag an.", opts: { A: "Nein, das Limit gilt", B: "Bis zu 20 € mehr", C: "Bis zu 40 € mehr" } }
  },
  en: {
    level: { short: "Level", title: "Which of these describes your game?", hint: "Pick the level you really play in a match, not your best day. If in doubt, take the lower one.", opts: { A: "I'm just starting out|Playtomic around 0–1", B: "Slow rallies work, pace gets difficult|Playtomic around 1.5–2", C: "I have most of the shots but still make many errors|Playtomic around 2.5–3.5", D: "I play with pace and put the ball where I want it|Playtomic around 4–4.5", E: "I play at a high level, including leagues or tournaments|Playtomic 5 and up" } },
    technique: { short: "Clean hits", title: "How often do you hit the ball in the middle of the racket?", hint: "Think of a normal match. If you often miss the middle, you need a bigger sweet spot, the zone that gives a clean hit.", opts: { A: "Rarely, many balls die on the racket", B: "About every second one", C: "Most of the time", D: "Almost always, even under pressure" } },
    currentRacket: { short: "Current racket", title: "Which racket do you play right now?", hint: "Your current racket is the best comparison: whatever it lacks, the new one should do better." },
    dislikes: { short: "Bothers you", title: "What bothers you about your current racket?", hint: "Pick everything that applies. We look for rackets that are better in exactly these areas.", opts: { A: "Not enough power", B: "Not enough control", C: "Too hard, too much vibration", D: "Too heavy", E: "Too sluggish, too head-heavy", F: "Sweet spot too small", G: "Not enough spin", H: "Too expensive, the next one should cost less", I: "Nothing, I just want something new" } },
    likes: { short: "Should stay", title: "What should definitely stay the same?", hint: "Rackets that are worse than yours in these areas drop down the list.", opts: { A: "The control", B: "The power", C: "The comfort", D: "The handling", E: "The head shape", F: "Nothing in particular" } },
    position: { short: "Role", title: "What is your role in doubles?", hint: "It decides whether your racket should be precise, quick or powerful.", opts: { A: "I keep the ball in play from the back and wait for errors", B: "Back or front, depending on my partner", C: "I build pressure at the net with volleys", D: "I finish points with smash and víbora" } },
    weakness: { short: "Lost points", title: "Where do you lose points at the moment?", hint: "Ideally only the one or two that matter most. We look for a racket that helps right there.", opts: { A: "My smashes don't get through", B: "My balls fly long or out", E: "I'm late at the net", F: "From the back I can't get the ball deep enough", I: "My bandeja and víbora lack spin", H: "None of these" }, tags: { A: "Smash", B: "Length and accuracy", E: "Speed at the net", F: "Defence from the back", I: "Spin" } },
    swing: { short: "Swing", title: "Where does the pace in your shots come from?", hint: "Ball speed mostly comes from your swing. If you bring a lot of it, you need control from the racket. If you hit short, you benefit from one that is easy to accelerate.", opts: { A: "I hit short and relaxed, the racket should help", B: "A bit of both", C: "I swing long and fast, I bring the pace myself" } },
    arm: { short: "Hitting arm", title: "How does your hitting arm feel after 90 minutes?", hint: "This gives us your target weight. You don't have to enter your height or body weight.", opts: { A: "Heavy and tired, I get slower", B: "I notice it, but it's fine", C: "Completely normal", D: "Fresh, I like some weight in a racket" } },
    joints: { short: "Discomfort", title: "Do you have discomfort in your elbow, wrist or shoulder?", hint: "If so, we look for lighter rackets first and softer ones second. It doesn't replace seeing a doctor.", opts: { A: "No", B: "Sometimes, rather mild", C: "Yes, regularly" } },
    injuryDetail: { short: "Affected area", title: "Where is the discomfort?", hint: "For the shoulder we pay more attention to low head weight, for elbow and wrist more to a soft core.", opts: { A: "Elbow", B: "Wrist", C: "Shoulder" } },
    frequency: { short: "Playing time", title: "How often do you play?", hint: "A lot of playing time puts more load on your arm, so comfort counts more.", opts: { A: "A few times a month or less", B: "About once a week", C: "2–3 times a week", D: "4 times a week or more" } },
    duelPower: { short: "Power or control", title: "What matters more to you?", hint: "You rarely get both at once. Tap the point that suits you.", left: "Power|Smashes should get through, even if one flies long", right: "Control|Balls should land where I aim, even if they are slower" },
    duelFeel: { short: "Soft or direct", title: "How should a hit feel?", hint: "Purely a matter of feel: measurements show that a hard core barely makes the ball faster.", left: "Soft and dampened|Easy on the arm, but a little less direct", right: "Hard and direct|Clear feedback on every hit, but more vibration" },
    duelSpeed: { short: "Quick or stable", title: "How should the racket sit in your hand?", hint: "A light racket gets to the ball faster, a heavy one is pushed back less on contact.", left: "Light and quick|Fast reactions at the net, less punch", right: "Heavy and stable|More mass behind the ball, but slower" },
    budget: { short: "Budget", title: "What is your maximum budget?", hint: "Rackets above your limit stay out of the top 3 as long as enough good matches cost less.", opts: { A: "Under €100", B: "€100–130", C: "€130–150", D: "€150–180", E: "€180–220", F: "€220+" } },
    shapePreference: { short: "Head shape", title: "Do you have a favourite head shape?", hint: "Round forgives the most. Teardrop sits in the middle. Diamond adds punch overhead but forgives less.", opts: { A: "Round", B: "Teardrop", C: "Diamond", D: "No, you decide" } },
    weightPref: { short: "Preferred weight", title: "Do you already know which weight suits you?", hint: "Without an answer we use the target weight from your other answers.", opts: { A: "Light, under 358 g", B: "Medium, 358–365 g", C: "Heavy, over 365 g", D: "No, you decide" } },
    balanceFeel: { short: "Balance", title: "Which balance do you like?", hint: "Handle-heavy feels quicker, head-heavy adds momentum to the smash.", opts: { A: "Handle-heavy", B: "Balanced", C: "Head-heavy", D: "No, you decide" } },
    noGos: { short: "No-gos", title: "Is there anything you definitely don't want?", hint: "Rackets like that only show up if nothing else fits.", opts: { A: "No diamond shape", B: "Nothing over 365 g", C: "No hard core", D: "Not head-heavy", E: "No pure beginner models", F: "No no-gos" } },
    growth: { short: "Room to grow", title: "Should the racket fit today or grow with you?", hint: "A racket to grow into is more demanding. It only pays off if you play or train a lot.", opts: { A: "It should fit my game today", B: "A good middle ground", C: "It should grow with me, I train a lot" } },
    brand: { short: "Brands", title: "Do you have favourite brands?", hint: "Matching models get a small bonus. What suits your game counts more.", opts: { A: "No", B: "NOX", C: "Bullpadel", D: "HEAD", E: "Adidas", F: "Babolat", G: "Other" } },
    budgetFlex: { short: "Flexibility", title: "Can a better match cost a little more?", hint: "If so, we raise your limit by this amount.", opts: { A: "No, the limit stands", B: "Up to €20 more", C: "Up to €40 more" } }
  }
};

const optionLabel = (id, key) => (questionText(id).opts[key] || "").split("|")[0];

function questionText(id) {
  return QUESTION_TEXT[LANG][id];
}

const RACKET_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="racket-icon" aria-hidden="true">
  <ellipse cx="12" cy="9" rx="7" ry="8" stroke="currentColor" stroke-width="1.6"/>
  <line x1="12" y1="17" x2="12" y2="23" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="9" cy="7" r="0.9" fill="currentColor"/>
  <circle cx="12" cy="6" r="0.9" fill="currentColor"/>
  <circle cx="15" cy="7" r="0.9" fill="currentColor"/>
  <circle cx="9" cy="11" r="0.9" fill="currentColor"/>
  <circle cx="12" cy="12" r="0.9" fill="currentColor"/>
  <circle cx="15" cy="11" r="0.9" fill="currentColor"/>
</svg>`;

let currentQuestion = 0;
let answers = {};
let testMode = "quick";
let activeQuestions = QUICK_QUESTION_DEFS;

// Snapshot of the most recently rendered results, used by share/history/partner features
let lastResults = null; // { profile, topThree, mode }

// Partner (doubles) mini-quiz state — always the Quick question set
let partnerAnswers = {};
let partnerCurrentQuestion = 0;

const getElement = id => document.getElementById(id);

function openModeSelect() {
  showScreen("mode");
  pushScreen("mode");
  window.scrollTo(0, 0);
}

getElement("startBtn").onclick = () => {
  getElement("startBtn").blur();
  if (ownProfile) openLastResult();
  else openModeSelect();
};

getElement("quickModeBtn").onclick = () => startTest("quick");
getElement("proModeBtn").onclick = () => startTest("pro");
getElement("modeBackBtn").onclick = () => {
  if (history.state && history.state.screen === "mode") history.back();
  else showScreen("hero");
};

getElement("langToggle").onclick = () => {
  setLang(LANG === "de" ? "en" : "de");
};

function setLang(lang) {
  LANG = lang;
  safeSet("padelFinderLang", lang);
  getElement("langToggle").textContent = lang === "de" ? "EN" : "DE";
  renderHeroStats(false);
  renderHomeNew();
  renderHomeMap();
  renderHome();
  applyStaticTranslations();
  if (getElement("racketDialog").open) closeRacket();
  if (!getElement("quiz").classList.contains("hidden")) {
    const typedRacket = getElement("racketSearchInput") && getElement("racketSearchInput").value;
    renderQuestion({ animate: false });
    if (editing) resultsNeedRerender = true;
    if (typedRacket && getElement("racketSearchInput")) { getElement("racketSearchInput").value = typedRacket; getElement("racketSearchInput").oninput(); }
  } else if (!getElement("results").classList.contains("hidden")) {
    const scrollY = window.scrollY;
    const typedCurrent = getElement("currentRacketInput") && getElement("currentRacketInput").value;
    showResults({ keepScroll: true });
    if (typedCurrent !== undefined && getElement("currentRacketInput")) {
      getElement("currentRacketInput").value = typedCurrent;
      applyCurrentRacket();
    }
    window.scrollTo(0, scrollY);
  } else if (!getElement("browseSection").classList.contains("hidden")) {
    // The hidden results page still has the old language; re-render it when browse closes.
    if (browseOpenedFromResults && lastResults) resultsNeedRerender = true;
  } else if (!getElement("partnerInvite").classList.contains("hidden")) {
    if (partnerStage === "quiz") renderPartnerQuestion({ restore: true });
    else if (partnerStage === "done") finishPartnerQuiz();
  }
}

function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    let value = t(key);
    if (typeof value === "function") value = value(RACKETS.length);
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const value = t(el.getAttribute("data-i18n-placeholder"));
    if (value !== undefined) el.placeholder = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const value = t(el.getAttribute("data-i18n-aria"));
    if (value !== undefined) el.setAttribute("aria-label", value);
  });
  document.documentElement.lang = LANG;
  document.title = t("meta.title");
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));
  if (typeof renderBrowseIfActive === "function") renderBrowseIfActive();
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

function restartApp() {
  location.href = location.pathname + location.search;
}

// --- Screens & browser history: back/forward moves between screens instead of leaving the app ---

const SCREEN_IDS = { mode: "modeSelect", quiz: "quiz", results: "results", browse: "browseSection", invite: "partnerInvite" };
let resultsNeedRerender = false;

function showScreen(screen) {
  document.querySelector(".hero").classList.toggle("hidden", screen !== "hero");
  getElement("homeSections").classList.toggle("hidden", screen !== "hero");
  if (screen === "hero") renderHome();
  Object.keys(SCREEN_IDS).forEach(name => getElement(SCREEN_IDS[name]).classList.toggle("hidden", name !== screen));
}

function pushScreen(screen) {
  if (!history.state || history.state.screen !== screen) history.pushState({ screen }, "");
}

window.addEventListener("popstate", event => {
  const dialog = getElement("racketDialog");
  if (dialog.open) {
    dialog.close();
    return;
  }
  const screen = (event.state && event.state.screen) || "hero";
  if (editing) { // left with the back button: keep the old answers
    answers = editing.backup;
    editing = null;
  }
  const browseOpen = !getElement("browseSection").classList.contains("hidden");
  if (screen === "browse") {
    if (!browseOpen) openBrowse({ fromHistory: true });
    return;
  }
  if (browseOpen) closeBrowse({ fromHistory: true });
  if (screen === "results" && location.hash.startsWith("#r=")) {
    if (!isSharedView) tryRestoreSharedResult();
    else showScreen("results");
    return;
  }
  if (screen === "results" && isSharedView && ownProfile) {
    openLastResult(loadRound().some(player => sharedPlayer && player.c === sharedPlayer.c) ? "game" : "match");
    return;
  }
  if (screen === "results" && lastResults) {
    showScreen("results");
    if (resultsNeedRerender) {
      resultsNeedRerender = false;
      showResults();
    }
    if (topBeforeEdit) {
      const top = lastResults.topThree[0].name;
      showToast(t(top === topBeforeEdit ? "answers.sameTop" : "answers.newTop")(top));
      topBeforeEdit = "";
      setTimeout(() => window.scrollTo(0, 0), 60); // after the browser has restored the old position
    }
  } else if (screen === "quiz" && getVisibleQuestions()[currentQuestion]) {
    showScreen("quiz");
    renderQuestion();
  } else if (screen === "invite" && invitedProfile) {
    showScreen("invite");
  } else if (screen === "mode") {
    showScreen("mode");
    window.scrollTo(0, 0);
  } else {
    showScreen("hero");
    window.scrollTo(0, 0);
  }
});

const questionsFor = mode => (mode === "pro" ? QUICK_QUESTION_DEFS.concat(PRO_EXTRA_QUESTION_DEFS) : QUICK_QUESTION_DEFS);

// --- Saved state: an unfinished quiz and the last result survive a reload or a closed tab ---

const DRAFT_KEY = "padelFinderDraft";
const LAST_KEY = "padelFinderLast";
const DRAFT_MAX_AGE = 14 * 24 * 60 * 60 * 1000;

// Storage is untrusted, so everything passes the same checks as a share link
function loadSaved(key) {
  try {
    const raw = JSON.parse(safeGet(key) || "null");
    if (!raw || typeof raw !== "object") return null;
    const clean = { m: raw.m === "pro" ? "pro" : "quick", a: sanitizeAnswers(raw.a), r: sanitizeRefine(raw.r), q: Math.max(0, Math.floor(+raw.q) || 0), top: String(raw.top || "") };
    if (!Object.keys(clean.a).length) return null;
    if (key === DRAFT_KEY && !(Date.now() - raw.t < DRAFT_MAX_AGE)) return null;
    return clean;
  } catch (e) {
    return null;
  }
}

function saveDraft() {
  if (Object.keys(answers).length) safeSet(DRAFT_KEY, JSON.stringify({ m: testMode, a: answers, q: currentQuestion, t: Date.now() }));
}

function saveLastResult() {
  if (isSharedView || !lastResults) return;
  ownProfile = { m: testMode, a: { ...answers }, r: { ...refineWeights }, top: lastResults.topThree[0].name };
  safeSet(LAST_KEY, JSON.stringify(ownProfile));
}

function resumeQuiz() {
  const draft = loadSaved(DRAFT_KEY);
  if (!draft) return;
  startTest(draft.m, draft);
}

function openLastResult(tab = "match") {
  if (!ownProfile) return;
  resultTab = tab;
  answers = { ...ownProfile.a };
  testMode = ownProfile.m;
  activeQuestions = questionsFor(testMode);
  refineWeights = { ...ownProfile.r };
  isSharedView = false;
  playerTests = ownTests();
  resultsRecorded = true;
  partnerStage = "idle";
  showScreen("results");
  pushScreen("results");
  showResults();
}

function startTest(mode, draft) {
  testMode = mode;
  activeQuestions = questionsFor(mode);
  answers = draft ? draft.a : {};
  editing = null;
  getElement("livePicks").querySelector(".live-row").innerHTML = "";
  // Continue at the first open question, which also covers drafts from an earlier version of the quiz
  const open = getVisibleQuestions().findIndex(def => answers[def.id] === undefined);
  currentQuestion = draft ? Math.min(draft.q, open < 0 ? getVisibleQuestions().length - 1 : open) : 0;
  resultsRecorded = false;
  isSharedView = false;
  playerTests = ownTests();
  resultTab = "match";
  partnerStage = "idle";
  refineWeights = { control: 0, power: 0, comfort: 0, price: 0 };
  history.replaceState(history.state, "", location.pathname + location.search);
  showScreen("quiz");
  pushScreen("quiz");
  renderQuestion();
}

function getVisibleQuestions() {
  return activeQuestions.filter(q => !q.showIf || q.showIf());
}

function playCardAnimation() {
  const card = getElement("questionCard");
  card.classList.remove("anim-in");
  void card.offsetWidth;
  card.classList.add("anim-in");
}

let answerLockUntil = 0; // swallows an accidental double tap that would also answer the next question

// Options that need the ratings of the current racket are hidden when it is not in the finder
const visibleOptions = def => (def.needsKnownRacket && !findRacketByName(getAnswer("currentRacket"))
  ? def.opts.filter(key => !def.needsKnownRacket.includes(key)) : def.opts);

const splitLabel = text => {
  const [label, small] = text.split("|");
  return { label, small };
};

// Answer buttons shared by the quiz and the partner check; pick and toggle are the names of the click handlers
function answerButtons(def, value, pick, toggle) {
  const text = questionText(def.id);
  if (def.duel) {
    const sides = [splitLabel(text.left), splitLabel(text.right)];
    const words = [t("duel.clear"), t("duel.rather"), t("duel.both"), t("duel.rather"), t("duel.clear")];
    const card = (side, key) => `<button type="button" class="duel-side${value && (value < 3) === (key === 1) && value !== 3 ? " leading" : ""}" onclick="${pick}(${key})"><b>${side.label}</b><span>${side.small}</span></button>`;
    return `<div class="duel">${card(sides[0], 1)}${card(sides[1], 5)}</div>
      <div class="duel-scale" role="group" aria-label="${text.title}">${words.map((word, i) => {
        const key = i + 1;
        const side = key < 3 ? sides[0].label : key > 3 ? sides[1].label : "";
        return `<button type="button" class="duel-step${value === key ? " selected" : ""}" data-key="${key}" aria-pressed="${value === key}" aria-label="${side ? `${word} ${side}` : word}" onclick="${pick}(${key})"><i aria-hidden="true"></i><span>${word}</span></button>`;
      }).join("")}</div>`;
  }
  const selected = Array.isArray(value) ? value : [value];
  return `<div class="options">${visibleOptions(def).map(key => {
    const isSelected = selected.includes(key);
    const { label, small } = splitLabel(text.opts[key]);
    const body = `<span>${label}${small ? `<small>${small}</small>` : ""}</span>`;
    return def.multi
      ? `<button type="button" class="option option-multi${isSelected ? " selected" : ""}" aria-pressed="${isSelected}" data-key="${key}" onclick="${toggle}('${key}')"><span class="check" aria-hidden="true"></span>${body}</button>`
      : `<button type="button" class="option${isSelected ? " selected" : ""}" aria-pressed="${isSelected}" data-key="${key}" onclick="${pick}('${key}')">${body}</button>`;
  }).join("")}</div>`;
}

function renderQuestion(options = {}) {
  if (!editing) saveDraft();
  const animate = options.animate !== false;
  const questions = getVisibleQuestions();
  const def = questions[currentQuestion];
  const text = questionText(def.id);
  const progressPercent = editing ? 100 : Math.round((currentQuestion + 1) / questions.length * 100);
  getElement("stepLabel").textContent = editing ? t("edit.label") : `${currentQuestion + 1} / ${questions.length}`;
  getElement("progressPct").textContent = editing ? "" : progressPercent + "%";
  getElement("bar").style.width = progressPercent + "%";
  getElement("progressBar").setAttribute("aria-valuenow", progressPercent);

  let html = `<div class="eyebrow">${editing ? text.short : `${t("q.frage")} ${currentQuestion + 1}`}${def.multi ? t("q.multiTag") : ""}</div><h2>${text.title}</h2>`;
  if (text.hint) html += `<p class="hint">${text.hint}</p>`;
  const backButton = editing
    ? `<button class="secondary" onclick="cancelEdit()">${t("edit.cancel")}</button>`
    : currentQuestion > 0
      ? `<button class="secondary" onclick="goToPrevious()">${t("q.back")}</button>`
      : `<span></span>`;

  if (def.racketSearch) {
    const current = findRacketByName(answers[def.id]);
    html += `<input type="text" id="racketSearchInput" class="text-input" value="${current ? current.name : ""}" placeholder="${t("current.placeholder")}" aria-label="${t("current.placeholder")}" autocomplete="off">`;
    html += `<div id="racketSuggestions" class="suggestions"></div>`;
    html += `<p class="hint racket-search-status" id="racketSearchStatus"></p>`;
    html += `<div class="options racket-choice">${["none", "other"].map(key => `<button type="button" class="option${answers[def.id] === key ? " selected" : ""}" aria-pressed="${answers[def.id] === key}" onclick="setCurrentRacket('${key}')"><span>${t("current." + key)}<small>${t(`current.${key}Hint`)}</small></span></button>`).join("")}</div>`;
    html += `<div class="actions">${backButton}<button class="primary" id="racketSearchNext" onclick="submitRacketSearch()">${t("q.next")}</button></div>`;
  } else {
    const value = answers[def.id];
    html += answerButtons(def, value, "chooseAnswer", "toggleAnswer");
    const next = def.multi || (value !== undefined && !editing)
      ? `<button class="primary" onclick="goToNext()"${!def.multi || getList(def.id).length ? "" : " disabled"}>${t(editing ? "edit.save" : "q.next")}</button>` : "";
    html += `<div class="actions">${backButton}${next}</div>`;
  }

  const card = getElement("questionCard");
  card.innerHTML = html;
  card.classList.toggle("no-anim", !animate);
  if (animate) {
    playCardAnimation();
    const heading = card.querySelector("h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    if (getElement("quiz").getBoundingClientRect().top < 0) getElement("quiz").scrollIntoView({ block: "start" });
  } else if (options.focusKey) {
    const option = card.querySelector(`[data-key="${options.focusKey}"]`);
    if (option) option.focus({ preventScroll: true });
  }

  if (def.racketSearch) {
    const input = getElement("racketSearchInput");
    const update = () => {
      const query = input.value.trim().toLowerCase();
      const match = matchRacketQuery(query);
      const anyPartial = !query || searchRackets(ALL_RACKETS, query).length > 0;
      renderSuggestions(input, getElement("racketSuggestions"), update);
      getElement("racketSearchNext").disabled = !match;
      const status = getElement("racketSearchStatus");
      if (match && match.name.toLowerCase() !== query) status.textContent = t("current.matched")(match.name);
      else status.textContent = anyPartial ? "" : t("current.notFound");
    };
    input.oninput = update;
    input.onkeydown = e => { if (e.key === "Enter") submitRacketSearch(); };
    update();
  }
  renderLivePicks();
}

// The three rackets that lead with the answers given so far. Tiles that stay in the lead keep their
// element, so only a newcomer fades in.
function renderLivePicks() {
  const box = getElement("livePicks");
  const show = Object.keys(answers).length >= 2;
  box.classList.toggle("hidden", !show);
  if (!show) return;
  box.querySelector(".live-title").textContent = t("live.title");
  const row = box.querySelector(".live-row");
  const tiles = [...row.children];
  const isFirst = !tiles.length;
  row.append(...computeTopThree().map(racket => {
    const known = tiles.find(tile => tile.dataset.name === racket.name);
    if (known) {
      known.classList.remove("is-new");
      return known;
    }
    const tile = document.createElement("div");
    tile.className = isFirst ? "live-pick" : "live-pick is-new";
    tile.dataset.name = racket.name;
    tile.innerHTML = `${racketImageBlock(racket)}<span>${racket.name}</span>`;
    return tile;
  }));
  while (row.children.length > 3) row.firstElementChild.remove();
}

// Tappable suggestions with photo, because native datalists are missing or clumsy on phones
function renderSuggestions(input, container, onPick) {
  const query = input.value.trim();
  const matches = query.length >= 2 && !findRacketByName(query) ? searchRackets(ALL_RACKETS, query)
    .sort((a, b) => a.name.length - b.name.length || b.season - a.season) // closest name first
    .slice(0, 6) : [];
  container.innerHTML = matches.map((r, i) => `<button type="button" class="suggestion" data-index="${i}">
    ${racketImageBlock(r)}<span><b>${r.name}</b><small>${t("shape." + r.form)} · ${formatNumber(r.weight)} g</small></span>
  </button>`).join("");
  container.querySelectorAll(".suggestion").forEach(button => {
    button.onclick = () => {
      input.value = matches[+button.dataset.index].name;
      onPick();
      input.focus({ preventScroll: true });
    };
  });
}

// Answer with the letter shown on the option
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) return;
  if (getElement("quiz").classList.contains("hidden")) return;
  const option = getElement("questionCard").querySelector(`[data-key="${event.key.toUpperCase().replace(/[^A-Z1-5]/g, "")}"]`);
  if (option) option.click();
});

function chooseAnswer(choice) {
  if (Date.now() < answerLockUntil) return;
  answerLockUntil = Date.now() + 250;
  answers[getVisibleQuestions()[currentQuestion].id] = choice;
  goToNext();
}

function toggleAnswer(choice) {
  const def = getVisibleQuestions()[currentQuestion];
  const exclusiveKeys = def.exclusive || [];
  let selected = getList(def.id);
  if (selected.includes(choice)) {
    selected = selected.filter(key => key !== choice);
  } else if (exclusiveKeys.includes(choice)) {
    selected = [choice];
  } else {
    selected = selected.filter(key => !exclusiveKeys.includes(key)).concat(choice);
  }
  answers[def.id] = selected;
  renderQuestion({ animate: false, focusKey: choice });
}

function setCurrentRacket(value) {
  if (Date.now() < answerLockUntil) return;
  answerLockUntil = Date.now() + 250;
  answers.currentRacket = value;
  if (value === "none") {
    delete answers.dislikes;
    delete answers.likes;
  } else {
    // Drop picks whose option no longer exists for an unknown racket
    activeQuestions.filter(def => def.needsKnownRacket && answers[def.id]).forEach(def => {
      const kept = answers[def.id].filter(key => visibleOptions(def).includes(key));
      if (kept.length) answers[def.id] = kept;
      else delete answers[def.id];
    });
  }
  goToNext();
}

function submitRacketSearch() {
  const match = matchRacketQuery(getElement("racketSearchInput").value);
  if (match) setCurrentRacket(match.name);
}

// --- Changing a single answer from the result page ---

let editing = null; // { id, backup } while one answer is being changed
let topBeforeEdit = ""; // set while the results are about to show the effect of a changed answer
const FOLLOW_UPS = { currentRacket: ["dislikes", "likes"], joints: ["injuryDetail"] };

function editAnswer(id) {
  editing = { id, backup: { ...answers } };
  currentQuestion = getVisibleQuestions().findIndex(def => def.id === id);
  showScreen("quiz");
  pushScreen("quiz");
  renderQuestion();
  window.scrollTo(0, 0);
}

function finishEdit() {
  editing = null;
  topBeforeEdit = lastResults.topThree[0].name;
  if (!["B", "C"].includes(answers.joints)) delete answers.injuryDetail;
  resultsNeedRerender = true;
  history.back(); // the popstate handler shows the results again
}

function cancelEdit() {
  history.back();
}

function goToNext() {
  const questions = getVisibleQuestions();
  if (editing) {
    // A changed answer can open follow-up questions, e.g. where the discomfort is
    const open = questions.findIndex((def, i) => i > currentQuestion && (FOLLOW_UPS[editing.id] || []).includes(def.id) && answers[def.id] === undefined);
    if (open < 0) {
      finishEdit();
      return;
    }
    currentQuestion = open;
    renderQuestion();
  } else if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    playReveal(showResults);
  }
}

function goToPrevious() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

let scoringSource = null;

function getAnswer(id) {
  return (scoringSource || answers)[id];
}

function getList(id) {
  const value = (scoringSource || answers)[id];
  return Array.isArray(value) ? value : value ? [value] : [];
}

// Temporarily reads getAnswer/getList from a different answers object — used
// to score the partner's own answers through the same scoring engine.
function withAnswers(ansObj, fn) {
  const previous = scoringSource;
  scoringSource = ansObj;
  try {
    return fn();
  } finally {
    scoringSource = previous;
  }
}

function rankRackets(ansObj) {
  return withAnswers(ansObj, () => {
    const context = scoringContext();
    return RACKETS
      .map(racket => ({ ...racket, rawScore: calculateRawScore(racket, context) }))
      .map(racket => ({ ...racket, score: calculateScore(racket.rawScore) }))
      .sort((a, b) => b.rawScore - a.rawScore);
  });
}

function getMaxBudget() {
  const budgetMap = { A: 99.99, B: 130, C: 150, D: 180, E: 220, F: 999 };
  let max = budgetMap[getAnswer("budget")] || 180;
  const flex = getAnswer("budgetFlex");
  if (flex === "B") max += 20;
  if (flex === "C") max += 40;
  return max;
}

const MAIN_BRANDS = { B: "NOX", C: "Bullpadel", D: "HEAD", E: "Adidas", F: "Babolat" };

function getBrandPrefs() {
  return getList("brand").map(key => MAIN_BRANDS[key]).filter(Boolean);
}

function matchesBrandPref(racket) {
  if (getBrandPrefs().includes(racket.brand)) return true;
  return getList("brand").includes("G") && !Object.values(MAIN_BRANDS).includes(racket.brand);
}

const NO_GO_CHECKS = {
  A: r => r.form === "Diamond",
  B: r => r.weight > 365,
  C: r => r.hardness >= 7,
  D: r => r.balance === "High",
  E: r => r.level === "Beginner"
};

function violatedNoGos(racket) {
  return getList("noGos").filter(key => NO_GO_CHECKS[key] && NO_GO_CHECKS[key](racket));
}

const BUDGET_BONUS = 8;

const LEVEL_RANK = { Beginner: 0, Intermediate: 1, Advanced: 2 };
const PLAYER_LEVEL = { A: 0, B: 0.65, C: 1.15, D: 1.6, E: 2 };

const DUEL_IDS = ["duelPower", "duelFeel", "duelSpeed"];

// -2 = clearly the left side, 2 = clearly the right side
function duel(id) {
  const value = +getAnswer(id);
  return value >= 1 && value <= 5 ? value - 3 : 0;
}

// "none" = no racket yet, "other" = plays a model that is not in the finder
function hasRacket() {
  const value = getAnswer("currentRacket");
  return !!value && value !== "none";
}

// The four wishes on a 1-10 scale. They follow from the either-or questions, because on separate
// importance sliders almost everybody rates everything as important.
function wishValues() {
  if (!DUEL_IDS.some(getAnswer) && LEGACY_QUESTION_DEFS.some(def => getAnswer(def.id))) {
    return { control: +getAnswer("control") || 7, power: +getAnswer("power") || 6, forgive: +getAnswer("forgive") || 7, comfort: +getAnswer("comfort") || 7 };
  }
  const clamp = value => Math.max(1, Math.min(10, Math.round(value * 2) / 2));
  return {
    control: clamp(6.5 + 1.5 * duel("duelPower")),
    power: clamp(6.5 - 1.5 * duel("duelPower")),
    forgive: clamp({ A: 9, B: 8, C: 6.5, D: 5.5 }[getAnswer("technique")] || 7),
    comfort: clamp(6.5 - 1.25 * duel("duelFeel") + ({ B: 1, C: 2 }[getAnswer("joints")] || 0))
  };
}

// How much each racket trait matters to this player, booked per category so the result page can
// explain where a score comes from. Reads the answers via getAnswer, so it works inside withAnswers.
function playerNeeds() {
  const needs = { style: {}, wishes: {}, level: {}, health: {}, current: {} };
  const add = (category, weights, factor = 1) => Object.keys(weights || {}).forEach(stat => {
    needs[category][stat] = (needs[category][stat] || 0) + weights[stat] * factor;
  });

  // Role in doubles, swing and the situations that cost points
  add("style", {
    A: { control: 1.7, forgiveness: 1.6 },
    C: { maneuver: 1.8, control: 1, power: 0.4 },
    D: { power: 2.2, effect: 1.3, maneuver: 0.5 }
  }[getAnswer("position")] || { control: 1.3, power: 0.8, maneuver: 0.7, forgiveness: 0.4 });
  add("style", { A: { power: 0.6, maneuver: 0.8 }, C: { control: 1.2 } }[getAnswer("swing")]);

  const weaknesses = getList("weakness").filter(key => key !== "H");
  const weaknessNeeds = {
    A: { power: 1.9 },
    B: { control: 1.9 },
    E: { maneuver: 1.9 },
    F: { forgiveness: 1, comfort: 0.6, power: 0.4 },
    I: { effect: 1.9 }
  };
  // Damped, so that ticking many situations does not drown everything else
  weaknesses.forEach(key => add("style", weaknessNeeds[key], 1 / Math.sqrt(weaknesses.length)));

  // Wishes are normalized to the same total, so nobody gets more say by asking for more
  const wishes = wishValues();
  const wishNorm = 27 / (wishes.control + wishes.power + wishes.forgive + wishes.comfort);
  const wishNeed = value => ((value * wishNorm) / 6.75) ** 1.6 * 1.7;
  add("wishes", { control: wishNeed(wishes.control), power: wishNeed(wishes.power), forgiveness: wishNeed(wishes.forgive), comfort: wishNeed(wishes.comfort) });
  const quickVsStable = duel("duelSpeed");
  if (quickVsStable < 0) add("wishes", { maneuver: -quickVsStable });
  if (quickVsStable > 0) add("wishes", { power: quickVsStable * 0.4 });

  add("level", { A: { forgiveness: 1.8 }, B: { forgiveness: 0.9 }, D: { effect: 0.5 } }[getAnswer("technique")]);
  add("level", { A: { forgiveness: 0.8, comfort: 0.3 }, B: { forgiveness: 0.5, comfort: 0.2 }, D: { effect: 0.4 }, E: { power: 0.4, effect: 0.6 } }[getAnswer("level")]);

  add("health", { B: { comfort: 1.4 }, C: { comfort: 2.6 } }[getAnswer("joints")]);
  add("health", { C: { comfort: 0.4 }, D: { comfort: 1.1 } }[getAnswer("frequency")]);

  // A racket that is not in the finder has no ratings to compare with, but likes and dislikes still count
  if (hasRacket() && !findRacketByName(getAnswer("currentRacket"))) {
    const missing = { A: { power: 1.6 }, B: { control: 1.6 }, C: { comfort: 1.6 }, D: { maneuver: 0.8 }, E: { maneuver: 1.6 }, F: { forgiveness: 1.6 }, G: { effect: 1.6 } };
    const keep = { A: { control: 0.8 }, B: { power: 0.8 }, C: { comfort: 0.8 }, D: { maneuver: 0.8 } };
    getList("dislikes").forEach(key => add("current", missing[key]));
    getList("likes").forEach(key => add("current", keep[key]));
  }
  return needs;
}

const sumNeeds = needs => {
  const total = {};
  FIT_STATS.forEach(stat => { total[stat] = Object.keys(needs).reduce((sum, key) => sum + (needs[key][stat] || 0), 0); });
  return total;
};

// The needs of a middle-of-the-road player. Comparing against them shows what is special about this player.
const NEUTRAL_ANSWERS = { level: "C", technique: "C", position: "B", weakness: ["H"], swing: "B", arm: "C", joints: "A", frequency: "B", duelPower: 3, duelFeel: 3, duelSpeed: 3 };
let neutralNeeds = null;

// Which rating (as catalogue share) the ideal racket has for each trait: a player who needs a trait
// more than average gets a high target, one who needs it less a low one.
function idealRacket(total) {
  if (!neutralNeeds) neutralNeeds = sumNeeds(withAnswers(NEUTRAL_ANSWERS, playerNeeds));
  const ideal = {};
  FIT_STATS.forEach(stat => {
    const base = Math.max(0.8, neutralNeeds[stat]);
    const ratio = Math.max(0.2, Math.max(0.25, total[stat]) / base);
    ideal[stat] = Math.max(0.2, Math.min(0.95, 0.58 + 0.42 * Math.log2(ratio)));
  });
  return ideal;
}

// 1 = exactly the wanted level. Too little of a trait costs more than too much of it.
function traitMatch(value, ideal) {
  const gap = value - ideal;
  return 1 - (gap < 0 ? -gap : gap * 0.6);
}

// Weight, head and core this player should look for in any shop. Every shift remembers the answer
// it comes from, so the result page can say why.
function targetSpecs() {
  const target = { weight: 362, head: 0.46, core: 5.6 };
  const why = { weight: [], head: [], core: [] };
  const shift = (spec, amount, reason) => {
    if (!amount) return;
    target[spec] += amount;
    why[spec].push({ amount, reason });
  };
  const byAnswer = (spec, id, amounts) => shift(spec, amounts[getAnswer(id)] || 0, id);

  byAnswer("weight", "arm", { A: -9, B: -3, D: 7 });
  byAnswer("weight", "joints", { B: -4, C: -8 });
  byAnswer("weight", "level", { A: -3, B: -2, D: 1, E: 2 });
  byAnswer("weight", "position", { C: -2, D: 2 });
  byAnswer("weight", "swing", { A: -2, C: 2 });
  byAnswer("weight", "frequency", { C: -1, D: -3 });
  shift("weight", duel("duelSpeed") * 3, "duelSpeed");

  byAnswer("head", "level", { A: -0.3, B: -0.12, D: 0.06, E: 0.12 });
  byAnswer("head", "technique", { A: -0.16, B: -0.08, D: 0.06 });
  byAnswer("head", "position", { A: -0.12, C: -0.06, D: 0.2 });
  byAnswer("head", "joints", { B: -0.08, C: -0.16 });
  shift("head", duel("duelPower") * -0.09, "duelPower");
  shift("head", duel("duelSpeed") * 0.05, "duelSpeed");

  byAnswer("core", "joints", { B: -1.1, C: -2.2 });
  byAnswer("core", "level", { A: -0.6, B: -0.3, D: 0.3, E: 0.6 });
  byAnswer("core", "swing", { A: -0.3, C: 0.4 });
  byAnswer("core", "frequency", { C: -0.2, D: -0.6 });
  shift("core", duel("duelFeel") * 0.95, "duelFeel");

  if (["B", "C"].includes(getAnswer("joints"))) {
    const regions = getList("injuryDetail");
    if (regions.includes("C")) shift("head", -0.12, "injuryDetail");
    if (regions.includes("A") || regions.includes("B")) shift("core", -0.5, "injuryDetail");
    // Whatever the role in doubles asks for, a sore arm or shoulder should not swing a head-heavy racket
    const limit = regions.includes("C") ? 0.25 : getAnswer("joints") === "C" ? 0.35 : 0.5;
    shift("head", Math.min(0, limit - target.head), "joints");
  }

  if (hasRacket()) {
    const current = findRacketByName(getAnswer("currentRacket"));
    const dislikes = getList("dislikes");
    // At least clearly lighter, quicker or softer than the racket that bothers the player
    const below = (spec, limit, step) => shift(spec, current ? Math.min(-step / 2, limit - target[spec]) : -step, "dislikes");
    if (dislikes.includes("D")) below("weight", current && current.weight - 8, 6);
    if (dislikes.includes("E")) below("head", current && headHeaviness(current) - 0.25, 0.2);
    if (dislikes.includes("C")) below("core", current && current.hardness - 1.5, 1);
  }

  // Stated preferences (Pro) pull the target most of the way
  const pull = (spec, goal, id) => { if (goal !== undefined) shift(spec, (goal - target[spec]) * 0.7, id); };
  pull("weight", { A: Math.min(target.weight, 353), B: Math.max(359, Math.min(364, target.weight)), C: Math.max(target.weight, 369) }[getAnswer("weightPref")], "weightPref");
  pull("head", { A: 0.12, B: 0.5, C: 0.88 }[getAnswer("shapePreference")], "shapePreference");
  pull("head", { A: 0.12, B: 0.5, C: 0.88 }[getAnswer("balanceFeel")], "balanceFeel");

  target.weight = Math.max(345, Math.min(372, target.weight));
  target.head = Math.max(0, Math.min(1, target.head));
  target.core = Math.max(4, Math.min(8, target.core));
  return { ...target, why };
}

function scoringContext() {
  const needs = playerNeeds();
  const total = sumNeeds(needs);
  return { needs, total, ideal: idealRacket(total), target: targetSpecs() };
}

// How a racket does on a complaint about the current one: above 0 = solved, 0 = no change, below 0 = even worse
const COMPLAINT_GAIN = {
  A: (racket, current) => racket.power - current.power,
  B: (racket, current) => racket.control - current.control,
  C: (racket, current) => current.hardness - racket.hardness || racket.comfort - current.comfort,
  D: (racket, current) => (racket.weight > current.weight ? -1 : racket.weight <= current.weight - 3 ? 1 : 0),
  E: (racket, current) => headHeaviness(current) - headHeaviness(racket) || racket.maneuver - current.maneuver,
  F: (racket, current) => racket.forgiveness - current.forgiveness,
  G: (racket, current) => racket.effect - current.effect,
  H: (racket, current) => current.price - racket.price
};

// Points for solving complaints about a racket the player knows from own experience
function complaintPoints(racket, known, complaints) {
  const delta = key => racket[key] - known[key];
  let points = 0;
  if (complaints.includes("A")) points += delta("power") * 6;
  if (complaints.includes("B")) points += delta("control") * 6;
  if (complaints.includes("C")) points += (known.hardness - racket.hardness) * 3 + delta("comfort") * 4;
  if (complaints.includes("D")) points += (known.weight - racket.weight) * 0.8;
  if (complaints.includes("E")) points += (headHeaviness(known) - headHeaviness(racket)) * 20 + delta("maneuver") * 3;
  if (complaints.includes("F")) points += delta("forgiveness") * 6;
  if (complaints.includes("G")) points += delta("effect") * 5;
  if (complaints.includes("H")) points += (known.price - racket.price) * 0.12;
  // A switch that does not solve the complaint is pointless, one that makes it worse is wrong
  complaints.filter(key => COMPLAINT_GAIN[key]).forEach(key => {
    const gain = COMPLAINT_GAIN[key](racket, known);
    if (gain <= 0) points -= gain < 0 ? 22 : 10;
  });
  return points;
}

// Rackets the player has really played, with a verdict: [{ name, v: "good" | "ok" | "bad", tags }].
// Own experience beats any rating, so it moves the ranking more than a single answer does.
let playerTests = [];

const TEST_POINTS = { good: { self: 10, alike: 4 }, ok: { self: -8, alike: 0 }, bad: { self: -80, alike: -14 } };

// 1 = plays the same, 0 = has little in common
function likeness(a, b) {
  const gap = FIT_STATS.reduce((sum, stat) => sum + (a[stat] - b[stat]) ** 2, 0)
    + ((a.weight - b.weight) / 5) ** 2 + ((headHeaviness(a) - headHeaviness(b)) * 4) ** 2 + ((a.hardness - b.hardness) / 1.5) ** 2;
  return Math.max(0, 1 - Math.sqrt(gap) / 4);
}

function testBonus(racket) {
  if (!playerTests.length) return 0;
  const sum = playerTests.reduce((total, test) => {
    const tested = findRacketByName(test.name);
    if (!tested) return total;
    const { self, alike } = TEST_POINTS[test.v];
    if (racket.name === tested.name) return total + self;
    if (isNearDuplicate(racket, tested)) return total + self * 0.75;
    return total + alike * likeness(racket, tested) + complaintPoints(racket, tested, test.tags);
  }, 0);
  return sum / Math.sqrt(playerTests.length);
}

// Every point is booked into a category so the result page can explain where a score comes from.
function scoreBreakdown(racket, context = scoringContext()) {
  const parts = { style: 0, wishes: 0, level: 0, health: 0, build: 0, budget: 0, nogo: 0, current: 0 };
  const { needs, ideal, target } = context;
  Object.keys(needs).forEach(key => {
    Object.keys(needs[key]).forEach(stat => {
      parts[key] += needs[key][stat] * traitMatch(racket.fit[stat], ideal[stat]) * 10;
    });
  });

  const joints = getAnswer("joints");
  const level = getAnswer("level");
  const isHard = racket.hardness >= 7;
  const head = headHeaviness(racket);

  // Build: distance to the target weight, head and core. Too heavy, too demanding or too hard costs more.
  const weightGap = racket.weight - target.weight;
  const headGap = head - target.head;
  const coreGap = racket.hardness - target.core;
  parts.build -= Math.min(20, Math.max(0, Math.abs(weightGap) - 2) * (weightGap > 0 ? 1.3 : 0.9));
  parts.build -= Math.abs(headGap) * (headGap > 0 ? 20 : 13);
  parts.build -= Math.abs(coreGap) * (coreGap > 0 ? 3.4 : 2.4);

  const shapePref = { A: "Round", B: "Teardrop", C: "Diamond" }[getAnswer("shapePreference")];
  if (shapePref && racket.form === shapePref) parts.wishes += 8;
  if (matchesBrandPref(racket)) parts.wishes += 6;

  // Level: the shop's level label against the player's level now, or a bit ahead of it if the racket should last
  if (level) {
    const ahead = ({ A: -0.1, B: 0.1, C: 0.45 }[getAnswer("growth")] || 0) + ({ A: -0.1, C: 0.1, D: 0.2 }[getAnswer("frequency")] || 0);
    const gap = LEVEL_RANK[racket.level] - PLAYER_LEVEL[level] - ahead;
    parts.level -= Math.abs(gap) ** 1.2 * 8;
    if (racket.form === "Diamond") parts.level -= { A: 14, B: 9 }[level] || 0;
  }

  // Joint health
  if (joints === "B" || joints === "C") {
    const strict = joints === "C" ? 1 : 0.5;
    if (racket.hardness >= 5) parts.health -= (isHard ? 14 : 4) * strict;
    parts.health -= Math.min(10, Math.max(0, racket.weight - 358) * 0.8) * strict;
    parts.health -= head * 8 * strict;
    const regions = getList("injuryDetail");
    if ((regions.includes("A") || regions.includes("B")) && isHard) parts.health -= 5;
    if (regions.includes("C")) parts.health -= head * 14 + (racket.form === "Diamond" ? 20 * strict : 0);
  }

  // Budget
  const maxBudget = getMaxBudget();
  if (racket.price <= maxBudget) parts.budget += BUDGET_BONUS;
  else parts.budget -= Math.min(18, (racket.price - maxBudget) * 0.18);

  // No-gos are soft exclusions: a violating racket can only surface if nothing else fits
  parts.nogo -= violatedNoGos(racket).length * 35;

  // Current racket as reference: fix what bothers the player, keep what they like
  const current = findRacketByName(getAnswer("currentRacket"));
  if (current) {
    const dislikes = getList("dislikes");
    const likes = getList("likes");
    const delta = key => racket[key] - current[key];

    parts.current += complaintPoints(racket, current, dislikes);

    if (likes.includes("A")) parts.current -= Math.max(0, -delta("control")) * 6;
    if (likes.includes("B")) parts.current -= Math.max(0, -delta("power")) * 6;
    if (likes.includes("C")) parts.current -= Math.max(0, -delta("comfort")) * 6;
    if (likes.includes("D")) parts.current -= Math.max(0, -delta("maneuver")) * 5 + Math.max(0, racket.weight - current.weight) * 0.5;
    if (likes.includes("E") && racket.form === current.form) parts.current += 10;
  }

  return parts;
}

function calculateRawScore(racket, context) {
  const parts = scoreBreakdown(racket, context);
  return Object.keys(parts).reduce((sum, key) => sum + parts[key], 0);
}

// The 0-100 scale for the current answers: 50 is the average racket in the catalogue, 100 would be
// a racket that is the best one in every single category. No score is ever capped, so two rackets
// only tie when they really fit equally well.
let scaleCache = { key: "", scale: null };

function scoreScale() {
  const key = JSON.stringify([scoringSource || answers, scoringSource ? null : [refineWeights, playerTests]]);
  if (scaleCache.key === key) return scaleCache.scale;
  const context = scoringContext();
  const all = RACKETS.map(racket => ({ ...scoreBreakdown(racket, context), refine: scoringSource ? 0 : refineBonus(racket), tests: scoringSource ? 0 : testBonus(racket) }));
  const average = {};
  let best = 0;
  Object.keys(all[0]).forEach(part => {
    const values = all.map(parts => parts[part]);
    average[part] = values.reduce((sum, value) => sum + value, 0) / values.length;
    if (part !== "tests") best += Math.max(...values);
  });
  const mean = Object.values(average).reduce((sum, value) => sum + value, 0);
  // Test notes shift scores but do not stretch the scale, otherwise every note would lower all scores
  const scale = { average, mean, perPoint: 50 / Math.max(1, best - (mean - average.tests)) };
  scaleCache = { key, scale };
  return scale;
}

function calculateScore(rawScore) {
  const { mean, perPoint } = scoreScale();
  return Math.round(Math.max(0, Math.min(100, 50 + (rawScore - mean) * perPoint)));
}

function getUserProfile() {
  const [net, defense] = { A: [3.5, 9], C: [9, 4.5], D: [9.5, 4] }[getAnswer("position")] || [6.5, 6.5];
  return { ...wishValues(), net, defense };
}

function polarPoint(cx, cy, radius, index, total) {
  const angle = (Math.PI / 180) * (-90 + (360 / total) * index);
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

function pointsToString(points) {
  return points.map(p => p.join(",")).join(" ");
}

function racketRadarValues(racket) {
  return [racket.control, racket.power, racket.forgiveness, racket.comfort, racket.net, racket.defense];
}

function profileRadarValues(profile) {
  return [profile.control, profile.power, profile.forgive, profile.comfort, profile.net, profile.defense];
}

// series: [{ values: [6 numbers 0-10], cssClass: "radar-user" }, ...] — drawn in order, so put
// filled/solid series first and dashed comparison series last so strokes stay visible on top.
function buildRadarSVG(series) {
  const labels = [t("radar.control"), t("radar.power"), t("radar.forgiveness"), t("radar.comfort"), t("radar.net"), t("radar.defense")];
  const cx = 150, cy = 150, maxR = 100;
  const total = labels.length;

  const gridRings = [0.25, 0.5, 0.75, 1].map(scale => {
    const pts = labels.map((_, i) => polarPoint(cx, cy, maxR * scale, i, total));
    return `<polygon points="${pointsToString(pts)}" class="radar-grid" />`;
  }).join("");

  const axisLines = labels.map((_, i) => {
    const [x, y] = polarPoint(cx, cy, maxR, i, total);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="radar-axis" />`;
  }).join("");

  const labelEls = labels.map((label, i) => {
    const [x, y] = polarPoint(cx, cy, maxR + 26, i, total);
    return `<text x="${x}" y="${y}" class="radar-label" text-anchor="middle" dominant-baseline="middle">${label}</text>`;
  }).join("");

  const polygons = series.map(s => {
    const pts = s.values.map((v, i) => polarPoint(cx, cy, (Math.min(10, v) / 10) * maxR, i, total));
    return `<polygon points="${pointsToString(pts)}" class="${s.cssClass}" />`;
  }).join("");

  return `<svg viewBox="0 0 300 300" class="radar-svg" role="img" aria-label="${t("radar.aria")}">
    ${gridRings}
    ${axisLines}
    ${polygons}
    ${labelEls}
  </svg>`;
}

function buildRadarChart(profile, racket) {
  return buildRadarSVG([
    { values: racketRadarValues(racket), cssClass: "radar-racket" },
    { values: profileRadarValues(profile), cssClass: "radar-user" }
  ]);
}

function createStatBars(racket) {
  const stats = [
    [t("stat.control"), racket.control],
    [t("stat.power"), racket.power],
    [t("stat.forgiveness"), racket.forgiveness],
    [t("stat.comfort"), racket.comfort],
    [t("stat.maneuver"), racket.maneuver],
    [t("stat.effect"), racket.effect]
  ];
  return `<div class="stat-bars">${stats.map(([label, value]) => `
    <div class="stat-bar-row">
      <span class="stat-bar-label">${label}</span>
      <div class="stat-bar-track"><div class="stat-bar-fill" data-target="${Math.round(value / 10 * 100)}" style="width:0%"></div></div>
      <span class="stat-bar-value">${value}/10</span>
    </div>`).join("")}</div>`;
}

function animateFillsAndScores(container, instant = false) {
  const applyFills = () => {
    container.querySelectorAll(".stat-bar-fill[data-target], .stage-fill[data-target], .bd-fill[data-target]").forEach(el => {
      el.style.width = el.getAttribute("data-target") + "%";
    });
    container.querySelectorAll(".score-ring[data-target]").forEach(el => {
      el.style.setProperty("--p", el.getAttribute("data-target"));
    });
  };
  if (instant || prefersReducedMotion()) {
    applyFills();
    container.querySelectorAll(".score[data-target]").forEach(el => {
      el.textContent = el.getAttribute("data-target") + "/100";
    });
    return;
  }
  // Scheduled with setTimeout (not requestAnimationFrame) so the fill still
  // happens even if the tab is backgrounded and rAF never gets a frame.
  setTimeout(applyFills, 20);

  container.querySelectorAll(".score[data-target]").forEach(el => {
    const target = +el.getAttribute("data-target");
    const duration = 700;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(progress * target) + "/100";
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    // Safety net: rAF pauses on a backgrounded tab, which could otherwise
    // leave the score stuck mid-count. Force the final value regardless.
    setTimeout(() => { el.textContent = target + "/100"; }, duration + 300);
  });
}

// --- Share ---

// Short links: "2q-B-C-1x9k2f-..." holds one block per question in a fixed order. New questions go to
// the end of this list, otherwise older links would be read wrongly.
const SHARE_ORDER = ["level", "technique", "currentRacket", "dislikes", "likes", "position", "weakness", "swing", "arm", "joints", "injuryDetail", "frequency", "duelPower", "duelFeel", "duelSpeed", "budget", "shapePreference", "weightPref", "balanceFeel", "noGos", "growth", "brand", "budgetFlex"];
const RACKET_CODES = { none: "0", other: "1" };

// Stable short code for a racket name, independent of its place in the catalogue
function racketCode(name) {
  let hash = 2166136261;
  for (const char of name) hash = Math.imul(hash ^ char.codePointAt(0), 16777619) >>> 0;
  return hash.toString(36);
}

function encodeShortState(answersIn = answers, mode = testMode, refineIn = refineWeights) {
  const blocks = SHARE_ORDER.map(id => {
    const value = answersIn[id];
    if (value === undefined) return "";
    if (id === "currentRacket") return RACKET_CODES[value] || racketCode(value);
    return Array.isArray(value) ? value.join("") : String(value);
  });
  const refine = REFINE_KEYS.map(key => (refineIn[key] || 0) + 2).join("");
  const head = `2${mode === "pro" ? "p" : "q"}${/^2+$/.test(refine) ? "" : refine}`;
  return [head, ...blocks].join("-").replace(/-+$/, "");
}

function decodeShortState(str) {
  const [head, ...blocks] = str.split("-");
  const answersIn = {};
  SHARE_ORDER.forEach((id, i) => {
    const block = blocks[i];
    if (!block) return;
    const def = questionsFor("pro").find(q => q.id === id);
    if (def.racketSearch) {
      const known = Object.keys(RACKET_CODES).find(key => RACKET_CODES[key] === block);
      answersIn[id] = known || (ALL_RACKETS.find(r => racketCode(r.name) === block) || {}).name;
    } else {
      answersIn[id] = def.multi ? block.split("") : block;
    }
  });
  const refine = {};
  REFINE_KEYS.forEach((key, i) => { refine[key] = head[2 + i] === undefined ? 0 : head[2 + i] - 2; });
  return { m: head[1] === "p" ? "pro" : "quick", a: answersIn, r: refine };
}

function encodeShareState() {
  // Results from before the new questions still carry the old sliders and need the long form
  if (Object.keys(answers).every(id => SHARE_ORDER.includes(id))) return encodeShortState();
  return btoa(encodeURIComponent(JSON.stringify({ m: testMode, a: answers, r: refineWeights })));
}

function decodeHashPayload(str) {
  try {
    // Messengers sometimes percent-encode the "=" padding or turn "+" into spaces.
    const base64 = decodeURIComponent(str).replace(/ /g, "+");
    return JSON.parse(decodeURIComponent(atob(base64)));
  } catch (e) {
    return null;
  }
}

function decodeShareState(str) {
  return /^2[pq]/.test(str) ? decodeShortState(str) : decodeHashPayload(str);
}

// "#r=<answers>&t=<test notes>&n=<name>", the last two only if there are any
function buildShareUrl() {
  const tests = encodeTests(playerTests), name = shareNameNow();
  return `${location.href.split("#")[0]}#r=${encodeShareState()}${tests ? `&t=${tests}` : ""}${name ? `&n=${encodeURIComponent(name)}` : ""}`;
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (e2) { copied = false; }
    document.body.removeChild(ta);
    return copied;
  }
}

function showToast(message) {
  let toast = getElement("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// --- History / progress ---

const HISTORY_KEY = "padelFinderHistory";
let resultsRecorded = false;
let isSharedView = false;

// Stored history is untrusted (other pages on the same github.io origin share storage):
// only entries with a known racket name and numeric values are kept, since they end up in innerHTML.
function isValidHistoryEntry(entry) {
  return !!entry
    && typeof entry.date === "number" && isFinite(entry.date)
    && !!findRacketByName(entry.topName)
    && !!entry.profile
    && ["control", "power", "forgive", "comfort"].every(key => typeof entry.profile[key] === "number" && isFinite(entry.profile[key]));
}

function loadHistory() {
  try {
    const parsed = JSON.parse(safeGet(HISTORY_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter(isValidHistoryEntry) : [];
  } catch (e) {
    return [];
  }
}

function saveHistoryEntry(entry) {
  const history = loadHistory();
  history.push(entry);
  safeSet(HISTORY_KEY, JSON.stringify(history.slice(-10)));
}

function clearHistory() {
  safeRemove(HISTORY_KEY);
  resultsRecorded = false;
  if (lastResults) showResults({ keepScroll: true });
}

function formatHistoryDate(timestamp) {
  return new Date(timestamp).toLocaleDateString(LANG === "de" ? "de-DE" : "en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function recordHistoryEntry(profile, topThree) {
  if (isSharedView || resultsRecorded) return;
  saveHistoryEntry({
    date: Date.now(),
    mode: testMode,
    topName: topThree[0].name,
    topScore: topThree[0].score,
    profile: { control: profile.control, power: profile.power, forgive: profile.forgive, comfort: profile.comfort }
  });
  resultsRecorded = true;
}

// The user's own last finished test ({ m, a, r, top }), never a shared link or a quiz in progress.
// Gates and feeds the "for your profile" score in browse mode, comparison and racket details.
let ownProfile = null;

function withOwnProfile(fn) {
  return asPlayer({ ...ownProfile, tests: ownTests() }, fn);
}

const currentScoreFor = racket => calculateScore(calculateRawScore(racket) + personalBonus(racket));
const personalScoreFor = racket => withOwnProfile(() => currentScoreFor(racket));

// --- Refine: live re-weighting on top of the quiz result, no retake needed ---

let refineWeights = { control: 0, power: 0, comfort: 0, price: 0 };

function refineBonus(racket) {
  return refineWeights.control * racket.control * 2.5
    + refineWeights.power * racket.power * 2.5
    + refineWeights.comfort * racket.comfort * 2.5
    + refineWeights.price * (150 - racket.price) * 0.15;
}

// Everything that is not an answer: the sliders on the result page and the notes on tested rackets
const personalBonus = racket => refineBonus(racket) + testBonus(racket);

// In-budget rackets always come first; over-budget ones are ranked by fit minus overshoot.
// Reads the budget via getAnswer, so call inside withAnswers when scoring someone else.
function orderByBudget(ranked) {
  const maxBudget = getMaxBudget();
  const inBudget = ranked.filter(r => r.price <= maxBudget);
  const fitMinusOvershoot = r => r.rawScore - (r.price - maxBudget) * 1.5;
  const overBudget = ranked
    .filter(r => r.price > maxBudget)
    .sort((a, b) => fitMinusOvershoot(b) - fitMinusOvershoot(a));
  return inBudget.concat(overBudget);
}

function rankForPlayer() {
  const currentName = (findRacketByName(getAnswer("currentRacket")) || {}).name;
  const context = scoringContext();
  const ranked = RACKETS
    .filter(racket => racket.name !== currentName)
    .map(racket => ({ ...racket, rawScore: calculateRawScore(racket, context) + personalBonus(racket) }))
    .sort((a, b) => b.rawScore - a.rawScore)
    .map(racket => ({ ...racket, score: calculateScore(racket.rawScore) }));
  return orderByBudget(ranked);
}

// Same brand, same shape and nearly the same ratings: a second color or edition of the same racket.
function isNearDuplicate(a, b) {
  return a.brand === b.brand && a.form === b.form
    && FIT_STATS.reduce((sum, stat) => sum + Math.abs(a[stat] - b[stat]), 0) <= 3;
}

const MAX_DIVERSITY_LOSS = 6; // points a place may give up so that the three picks are real alternatives

function computeTopThree() {
  const ranked = rankForPlayer();
  const picks = [ranked[0]];
  const brandLimit = getBrandPrefs().length ? 3 : 2;
  while (picks.length < 3) {
    const rest = ranked.filter(r => !picks.includes(r));
    const next = rest[0];
    const adds = r => !picks.some(p => isNearDuplicate(p, r)) && picks.filter(p => p.brand === r.brand).length < brandLimit;
    const varied = rest.find(adds);
    const maxBudget = getMaxBudget();
    const worthIt = varied && next.score - varied.score <= MAX_DIVERSITY_LOSS && (varied.price <= maxBudget || next.price > maxBudget);
    picks.push(worthIt ? varied : next);
  }
  return picks;
}

// Two extra hints next to the top three: a clearly cheaper racket that fits almost as well, and a
// better fit just above the budget. Both only appear when the numbers back them up.
function computeTips(topThree) {
  const ranked = rankForPlayer().filter(r => !topThree.some(p => p.name === r.name) && !violatedNoGos(r).length);
  const top = topThree[0];
  const maxBudget = getMaxBudget();
  const cheaper = ranked
    .filter(r => r.price <= maxBudget && r.price <= top.price * 0.75 && r.price < Math.min(...topThree.map(p => p.price)) && top.score - r.score <= 10)
    .sort((a, b) => b.score - a.score || a.price - b.price)[0];
  // Judge the over-budget racket as if it were affordable, otherwise the budget penalty hides it
  const context = scoringContext();
  const withoutBudget = r => calculateScore(r.rawScore - scoreBreakdown(r, context).budget + BUDGET_BONUS);
  const stretch = maxBudget >= 900 || top.price > maxBudget ? undefined : ranked
    .filter(r => r.price > maxBudget && r.price <= maxBudget + 40)
    .map(r => ({ ...r, score: withoutBudget(r) }))
    .filter(r => r.score >= top.score + 4)
    .sort((a, b) => b.score - a.score || a.price - b.price)[0];
  return { cheaper, stretch };
}

const REFINE_KEYS = ["control", "power", "comfort", "price"];

function sanitizeRefine(raw) {
  const out = {};
  REFINE_KEYS.forEach(key => {
    out[key] = Math.max(-2, Math.min(2, Math.round(+((raw || {})[key]) || 0)));
  });
  return out;
}

function buildRefinePanel() {
  const slider = (id, key, label) =>
    `<div class="refine-row">
      <span class="refine-label">${label}</span>
      <span class="refine-end">${t("refine.less")}</span>
      <input type="range" class="refine-slider" id="${id}" min="-2" max="2" step="1" value="${refineWeights[key]}" oninput="applyRefine()" aria-label="${t("refine.aria")(label)}">
      <span class="refine-end">${t("refine.more")}</span>
    </div>`;
  return `<section class="analysis anim-in refine-panel">
    <h2 class="analysis-title">${t("refine.title")}</h2>
    <p class="hint">${t("refine.desc")}</p>
    ${slider("refineControl", "control", t("refine.control"))}
    ${slider("refinePower", "power", t("refine.power"))}
    ${slider("refineComfort", "comfort", t("refine.comfort"))}
    ${slider("refinePrice", "price", t("refine.cheaper"))}
    <button class="secondary" onclick="resetRefine()">${t("refine.reset")}</button>
    <h3>${t("refine.now")}</h3>
    <div id="refineTop" class="live-row"></div>
  </section>`;
}

function applyRefine() {
  refineWeights = sanitizeRefine({
    control: getElement("refineControl").value,
    power: getElement("refinePower").value,
    comfort: getElement("refineComfort").value,
    price: getElement("refinePrice").value
  });
  renderResultsBody(lastResults.profile, computeTopThree(), true);
  saveLastResult();
}

function resetRefine() {
  ["refineControl", "refinePower", "refineComfort", "refinePrice"].forEach(id => { getElement(id).value = 0; });
  refineWeights = sanitizeRefine({});
  renderResultsBody(lastResults.profile, computeTopThree(), true);
}

// Answers one step away from the given one: the neighbouring option, or a list with one entry less
function nearbyAnswers(def) {
  const value = answers[def.id];
  if (value === undefined) return [];
  if (def.duel) return [value - 1, value + 1].filter(v => v >= 1 && v <= 5);
  if (def.ordered) return [-1, 1].map(step => def.opts[def.opts.indexOf(value) + step]).filter(Boolean);
  if (def.multi && value.length > 1) return value.map(key => value.filter(k => k !== key));
  return [];
}

// How much the result hangs on single answers: every answer is moved by one step, one at a time.
// "kept" counts how often the top match stays among the first three, "pivots" are the questions
// where such a small change already puts another racket first.
function checkStability(topName) {
  const given = answers;
  let tested = 0, kept = 0;
  const pivots = [];
  try {
    getVisibleQuestions().forEach(def => {
      const variants = nearbyAnswers(def);
      let lost = 0;
      variants.forEach(value => {
        answers = { ...given, [def.id]: value };
        const names = computeTopThree().map(r => r.name);
        tested++;
        if (names.includes(topName)) kept++;
        if (names[0] !== topName) lost += names.includes(topName) ? 1 : 2;
        answers = given;
      });
      if (lost) pivots.push({ id: def.id, weight: lost / variants.length });
    });
  } finally {
    answers = given;
  }
  return { tested, kept, pivots: pivots.sort((a, b) => b.weight - a.weight).map(p => p.id) };
}

function buildResultCheck(topThree) {
  const top = topThree[0];
  const { tested, kept, pivots } = checkStability(top.name);
  if (!tested) return "";
  const share = kept / tested;
  const grade = share >= 0.85 ? "solid" : share >= 0.6 ? "fair" : "close";
  const isTie = top.score - topThree[1].score <= 2;
  const chips = isSharedView ? "" : pivots.slice(0, 3).map(id => `<button type="button" class="chip" onclick="editAnswer('${id}')">${questionText(id).short}</button>`).join("");
  return `<section class="result-check ${grade} anim-in">
    <h3>${t("check." + grade)}</h3>
    <p>${t("check.text")(kept, tested, top.name)}${isTie ? ` ${t("check.tie")(topThree[1].name)}` : ""}</p>
    ${chips ? `<div class="chip-row"><span>${t("check.pivots")}</span>${chips}</div>` : ""}
  </section>`;
}

const BREAKDOWN_KEYS = ["style", "wishes", "level", "health", "build", "budget", "nogo", "current"];

function buildScoreBreakdown(racket, options = {}) {
  const { average, perPoint } = scoreScale();
  const mine = { ...scoreBreakdown(racket), refine: refineBonus(racket), tests: testBonus(racket) };
  const rows = BREAKDOWN_KEYS.concat("refine", "tests")
    .map(key => ({ key, value: (mine[key] - average[key]) * perPoint }))
    .map(row => ({ ...row, points: Math.round(row.value) }));
  // Rounding leftovers go to the biggest row, so 50 plus all rows is exactly the shown score
  const biggest = rows.reduce((a, b) => (Math.abs(b.value) > Math.abs(a.value) ? b : a));
  biggest.points += racket.score - 50 - rows.reduce((sum, row) => sum + row.points, 0);
  const visible = rows.filter(row => row.points !== 0).sort((a, b) => b.points - a.points);
  if (!visible.length) return "";
  const maxAbs = Math.max(...visible.map(row => Math.abs(row.points)));
  const rowsHtml = visible.map(({ key, points }) => {
    const cls = points >= 0 ? "pos" : "neg";
    const label = points > 0 ? `+${points}` : `−${-points}`;
    return `<div class="bd-row ${cls}">
      <span class="bd-label">${t(key === "nogo" && points > 0 ? "bd.nogoOk" : "bd." + key)}</span>
      <div class="bd-track"><div class="bd-fill" data-target="${Math.round(Math.abs(points) / maxAbs * 100)}" style="width:0%"></div></div>
      <span class="bd-value">${label}</span>
    </div>`;
  }).join("");
  return `<details class="breakdown"${options.open ? " open" : ""}>
    <summary>${t("bd.title")}</summary>
    <p class="hint">${t("bd.desc")(RACKETS.length)}</p>
    ${rowsHtml}
  </details>`;
}

function buildTipCard(racket, label, text) {
  return `<button type="button" class="tip-card" data-racket="${escapeAttr(racket.name)}" onclick="openRacket(this.dataset.racket)">
    ${racketImageBlock(racket)}
    <span class="tip-text"><small>${label}</small><b>${racket.name}</b><span>${text}</span></span>
    <span class="tip-price">${formatEuro(racket.price)}</span>
  </button>`;
}

function buildTips(topThree) {
  const { cheaper, stretch } = computeTips(topThree);
  const top = topThree[0];
  const older = previousSeasonDeal(top);
  const cards = [];
  if (older && !topThree.some(r => r.name === older.name)) {
    cards.push(buildTipCard(older, t("tip.older"), t("tip.olderText")(older.season, Math.round(top.price - older.price))));
  }
  if (cheaper && !(older && older.name === cheaper.name)) {
    cards.push(buildTipCard(cheaper, t("tip.cheaper"), t("tip.cheaperText")(cheaper.score, Math.round(top.price - cheaper.price))));
  }
  if (stretch) {
    cards.push(buildTipCard(stretch, t("tip.stretch"), t("tip.stretchText")(stretch.score, Math.max(1, Math.round(stretch.price - getMaxBudget())))));
  }
  if (!cards.length) return "";
  return `<section class="tips anim-in"><h2 class="section-title">${t("results.tipsTitle")}</h2><div class="tip-list-cards">${cards.join("")}</div></section>`;
}

// Reads a target as words: values between two steps name both
const wordFor = (value, steps) => steps.find(([limit]) => value <= limit)[1];

function targetWords(target) {
  const low = Math.round(target.weight / 5) * 5 - 5;
  const shapes = ["Round", "Teardrop", "Diamond"].map(form => t("shape." + form));
  const balances = ["Low", "Medium", "High"].map(key => t("balance." + key));
  const cores = ["Flexible / Comfort", "Hybrid / Intermediate", "Stiff / Power"].map(key => t("feel." + key));
  const range = (a, b) => `${a} ${t("spec.to")} ${b}`;
  const either = (a, b) => `${a} ${t("spec.or")} ${b}`;
  return {
    weight: `${low}–${low + 10} g`,
    shape: wordFor(target.head, [[0.2, shapes[0]], [0.4, either(shapes[0], shapes[1])], [0.6, shapes[1]], [0.8, either(shapes[1], shapes[2])], [1, shapes[2]]]),
    balance: wordFor(target.head, [[0.25, balances[0]], [0.42, range(balances[0], balances[1])], [0.6, balances[1]], [0.82, range(balances[1], balances[2])], [1, balances[2]]]),
    core: wordFor(target.core, [[4.7, cores[0]], [5.2, range(cores[0], cores[1])], [6.2, cores[1]], [7.2, range(cores[1], cores[2])], [8, cores[2]]])
  };
}

// The answers that moved a target the most, in the direction it ended up moving
function targetReason(shifts) {
  const direction = Math.sign(shifts.reduce((sum, s) => sum + s.amount, 0));
  const reasons = shifts
    .filter(s => Math.sign(s.amount) === direction)
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
    .map(s => t("why." + s.reason)[direction < 0 ? 0 : 1])
    .filter(Boolean);
  const unique = [...new Set(reasons)].slice(0, 2);
  // "because you hit short and you like it soft": the second "you" is not needed
  const subject = /^(du|you) /;
  if (unique.length === 2 && subject.test(unique[0])) unique[1] = unique[1].replace(subject, "");
  return unique.length ? t("spec.because")(joinList(unique)) : t("spec.neutral");
}

// 0 = fits, 1 = a little off, 2 = clearly off
function specGaps(racket, target) {
  const grade = (gap, ok, near) => (gap <= ok ? 0 : gap <= near ? 1 : 2);
  const headGap = order => grade(Math.abs(order / 2 - target.head), 0.3, 0.6);
  return {
    weight: grade(Math.abs(racket.weight - target.weight), 6, 11),
    shape: headGap(FORM_ORDER[racket.form]),
    balance: headGap(BALANCE_ORDER[racket.balance]),
    core: grade(Math.abs(racket.hardness - target.core), 1.3, 2.6)
  };
}

function buildSpecSheet(top) {
  const target = targetSpecs();
  const words = targetWords(target);
  const gaps = specGaps(top, target);
  const rows = [
    ["weight", target.why.weight, `${formatNumber(top.weight)} g`],
    ["shape", target.why.head, t("shape." + top.form)],
    ["balance", null, t("balance." + top.balance)],
    ["core", target.why.core, t("feel." + top.feel)]
  ];
  return `<section class="analysis anim-in spec-sheet">
    <h2 class="analysis-title">${t("spec.title")}</h2>
    <p class="hint">${t("spec.desc")}</p>
    <dl class="spec-rows"><div class="spec-head" aria-hidden="true"><span></span><span>${t("spec.ideal")}</span><span>${top.name}</span></div>${rows.map(([key, why, value]) => `<div>
      <dt>${t("detail." + key)}</dt>
      <dd><b>${words[key]}</b>${why ? `<small>${targetReason(why)}</small>` : ""}</dd>
      <dd class="spec-match gap-${gaps[key]}"><small>${top.name}</small><span>${value}</span><em>${t("spec.gap" + gaps[key])}</em></dd>
    </div>`).join("")}</dl>
  </section>`;
}

function buildProfileSection(profile, top) {
  return `${buildSpecSheet(top)}<section class="analysis anim-in">
    <h2 class="analysis-title">${t("analysis.title")}</h2>
    <p class="hint">${t("analysis.desc")}</p>
    <div class="radar-wrap">${buildRadarChart(profile, top)}</div>
    <div class="radar-legend"><span><i class="legend-dot legend-user"></i>${t("analysis.legendUser")}</span><span><i class="legend-dot legend-racket"></i>${top.name}</span></div>
  </section>`;
}

function answerText(def) {
  const value = answers[def.id];
  if (def.racketSearch) return findRacketByName(value) ? value : t("current." + value);
  if (def.duel) {
    const text = questionText(def.id);
    if (value === 3) return t("duel.both");
    return `${splitLabel(value < 3 ? text.left : text.right).label} (${t(Math.abs(value - 3) === 2 ? "duel.clear" : "duel.rather").toLowerCase()})`;
  }
  return getList(def.id).map(key => optionLabel(def.id, key)).join(" · ");
}

// Every answer in one list, each one can be changed without taking the test again
function buildAnswerList() {
  const rows = getVisibleQuestions().filter(def => answers[def.id] !== undefined);
  if (isSharedView || !rows.length) return "";
  return `<details class="analysis answer-list anim-in">
    <summary><span class="analysis-title">${t("answers.title")}</span><span class="hint">${t("answers.desc")}</span></summary>
    <ul>${rows.map(def => `<li><span>${questionText(def.id).short}</span><b>${answerText(def)}</b><button type="button" class="link-btn" onclick="editAnswer('${def.id}')" aria-label="${questionText(def.id).short}: ${t("answers.change")}">${t("answers.change")}</button></li>`).join("")}</ul>
  </details>`;
}

// Four quick tests for the shop or club, the one that matters most to this player first
function buildTestGuide() {
  const position = getAnswer("position");
  const weaknesses = getList("weakness");
  const sore = ["B", "C"].includes(getAnswer("joints")) || getAnswer("arm") === "A";
  const priority = {
    volleys: (position === "C" ? 2 : 0) + (weaknesses.includes("E") ? 2 : 0),
    offCentre: { A: 3, B: 2 }[getAnswer("technique")] || 0,
    overhead: (position === "D" ? 2 : 0) + (weaknesses.includes("A") || weaknesses.includes("I") ? 2 : 0),
    arm: sore ? 5 : 0
  };
  const steps = Object.keys(priority).sort((a, b) => priority[b] - priority[a]);
  return `<section class="analysis anim-in">
    <h2 class="analysis-title">${t("test.title")}</h2>
    <p class="hint">${t("test.desc")}</p>
    <ol class="test-steps">${steps.map(key => `<li><b>${t(`test.${key}`)}</b><span>${t(`test.${key}Text`)}</span></li>`).join("")}</ol>
    <details class="method">
      <summary>${t("method.title")}</summary>
      <ul>${t("method.points").map(point => `<li>${point}</li>`).join("")}</ul>
    </details>
  </section>`;
}

function renderResultsBody(profile, topThree, instant = false) {
  lastResults.topThree = topThree;
  const body = getElement("resultsBody");
  if (instant) body.style.minHeight = body.offsetHeight + "px";
  body.innerHTML = createTopCard(topThree[0])
    + buildResultCheck(topThree)
    + `<h2 class="section-title anim-in">${t("results.altTitle")}</h2>`
    + `<div class="alt-grid">${topThree.slice(1).map((r, i) => createAltCard(r, i + 1, topThree[0])).join("")}</div>`
    + buildTips(topThree);
  const profileBox = getElement("resultsProfile");
  profileBox.innerHTML = buildProfileSection(profile, topThree[0]);
  [body, profileBox].forEach(box => {
    box.classList.toggle("static", instant);
    animateFillsAndScores(box, instant);
  });
  getElement("refineTop").innerHTML = topThree.map(r => `<button type="button" class="live-pick" data-racket="${escapeAttr(r.name)}" onclick="openRacket(this.dataset.racket)">${racketImageBlock(r)}<span>${r.name}</span></button>`).join("");
  if (getElement("resultMap").firstChild) mountCourtMap(getElement("resultMap"), { personal: true });
  if (instant) requestAnimationFrame(() => { body.style.minHeight = ""; });
  if (getElement("currentRacketInput")) applyCurrentRacket();
}

// --- Accessory recommendations (real products from padelreference.com) ---

const PR_IMG = "https://www.padelreference.com/storage/";
const PR_URL = "https://www.padelreference.com/en/";

// Verified on padelreference.com (December 2026). Shoes are left out on purpose: every model is gendered.
const ACCESSORIES = [
  { name: "Padel Reference Overgrip White x4", brand: "Padel Reference", category: "overgrip", price: 6.9, url: PR_URL + "padel-accessories/p/overgrip-padel-reference-white-x4", image: PR_IMG + "767/surgrip-padel-reference-blanc.webp", goodFor: ["beginner", "frequent_player"] },
  { name: "Dunlop Tour Pro Overgrips White x3", brand: "Dunlop", category: "overgrip", price: 6.9, url: PR_URL + "padel-accessories/p/dunlop-tour-pro-overgrips-white-x3", image: PR_IMG + "22053/2hfBDBTuqxLyk9Svs2myOpQpitVD0P-metaNjIzNzk4XzAxLmpwZw%3D%3D-.webp", goodFor: ["more_grip", "comfort_joints", "frequent_player"] },
  { name: "Head Prime Tour White Overgrip x12", brand: "HEAD", category: "overgrip", price: 21.9, url: PR_URL + "padel-accessories/p/head-prime-tour-white-overgrip-x12", image: PR_IMG + "13281/W4i4UX1cGwdD1AEoskcG3zPL2hCp7H-metaMS5wbmc%3D-.webp", goodFor: ["more_grip", "frequent_player"] },
  { name: "Oxdog Supertech Black Overgrips x2", brand: "Oxdog", category: "overgrip", price: 6.9, url: PR_URL + "padel-accessories/p/oxdog-supertech-black-overgrips-x2", image: PR_IMG + "19312/iWr7KgUuSiU8IWmfQ2UNE97owkTSsG-metac2hvcHBpbmcuanBlZw%3D%3D-.webp", goodFor: ["more_grip", "frequent_player"] },
  { name: "Bullpadel Hesacore Gel Grip", brand: "Bullpadel", category: "overgrip", price: 16.9, url: PR_URL + "padel-accessories/p/grip-bullpadel-hesacore-gel", image: PR_IMG + "799/grip-bullpadel-hesacore-carbon-.webp", goodFor: ["comfort_joints", "more_grip"] },
  { name: "Head Pro S+ x Padel Reference Balls", brand: "HEAD", category: "balls", price: 5.9, url: PR_URL + "padel-balls/p/head-pro-s-plus-x-padelreference-padel-balls", image: PR_IMG + "15989/A7XaodbQCUSBt3lcVHzXzlNVGntaLK-metaVmlzdWVscyByYXF1ZXR0ZXMucG5n-.webp", goodFor: ["frequent_player"] },
  { name: "Dunlop Fort Padel", brand: "Dunlop", category: "balls", price: 5.9, url: PR_URL + "padel-balls/p/dunlop-fort-padel", image: PR_IMG + "17231/0u6Lo4XN7Yya1OcF7QdjZCQYdjeVOQ-metaYm9pdGUtZGUtYmFsbGVzLWR1bmxvcC1mb3J0LXBhZGVsLmpwZw%3D%3D-.webp", goodFor: ["frequent_player"] },
  { name: "Bullpadel Premium Pro", brand: "Bullpadel", category: "balls", price: 4.9, url: PR_URL + "padel-balls/p/bullpadel-premium-pro", image: PR_IMG + "17542/PbYilHQaXrzpCPWouYSMqAZIvsN8Uc-metadHViZS1kZS1iYWxsZXMtYnVsbHBhZGVsLXByZW1pdW0tcHJvLndlYnA%3D-.webp", goodFor: ["frequent_player"] },
  { name: "Head Pro+ Padel Balls", brand: "HEAD", category: "balls", price: 5.9, url: PR_URL + "padel-balls/p/head-pro-plus-padel-balls", image: PR_IMG + "11003/3RbclAXD6qGX34CH4pmjw7xC205K7n-metaMy1iYWxsLWhlYWQtcGFkZWwtcHJvLXNpbmdsZS1jYW4ucG5n-.webp", goodFor: ["frequent_player"] },
  { name: "3 Tubes Dunlop Eco Padel Balls", brand: "Dunlop", category: "balls", price: 23.9, url: PR_URL + "padel-balls/p/3-tubes-of-dunlop-eco-padel-balls", image: PR_IMG + "19980/AoABepRqX54Pk9egMPgzdfeux1Ry50-metaMTE5ODU0LXRyaXBhY2stZGUtYm90ZXMtZGUtMy1ib2xhcy1kdW5sb3AtZWNvLXBhZGVsLTYwMTU1NGV1LTEyMDB4MTIwM.webp", goodFor: ["frequent_player"] },
  { name: "Bullpadel Racket Protector Transparent", brand: "Bullpadel", category: "protector", price: 4.9, url: PR_URL + "padel-accessories/p/bullpadel-racket-protector-transparent", image: PR_IMG + "10349/B5XaFOOw04eV7cReyI4AXj3qFyF0h6-metaNTQucG5n-.webp", goodFor: ["frame_protection", "beginner"] },
  { name: "Padel Reference Racket Protector", brand: "Padel Reference", category: "protector", price: 5.5, url: PR_URL + "padel-accessories/p/padel-reference-racket-protector-transparent", image: PR_IMG + "11292/X4PqN2YrX3x0czeqV2hdqpfoykdVri-metaNjMucG5n-.webp", goodFor: ["frame_protection", "beginner"] },
  { name: "Head Antishock Skin", brand: "HEAD", category: "protector", price: 6.9, url: PR_URL + "padel-accessories/p/head-antishock-skin-overgrip", image: PR_IMG + "9716/yVVCT1N33iFwODcgFpkqVlg3vhWIpu-metaYW50aXNob2NrLXNraW4tcGFkZWwtMi5qcGc%3D-.webp", goodFor: ["frame_protection", "beginner"] },
  { name: "Babolat Court Lite Backpack", brand: "Babolat", category: "bag", price: 44.9, url: PR_URL + "padel-bag/p/babolat-court-lite-navy-blue-backpack", image: PR_IMG + "22504/3p8rLqz0O8g3TXJtQZE3Y5vgXFNbue-metaNzQwMTAwMDkwXzEud2VicA%3D%3D-.webp", goodFor: ["travel_storage"] },
  { name: "Dunlop Club Thermo Backpack", brand: "Dunlop", category: "bag", price: 44.9, url: PR_URL + "padel-bag/p/dunlop-club-thermo-backpack-blackgrey", image: PR_IMG + "26335/Sac-de-padel-Dunlop-noir-thermos.webp", goodFor: ["travel_storage", "frequent_player"] },
  { name: "Head Tour 25L Backpack", brand: "HEAD", category: "bag", price: 69.9, url: PR_URL + "padel-bag/p/head-tour-25l-black-backpack", image: PR_IMG + "22545/m96ejm1dS0wdoUYcJMrStd3gATPW2h-metaMzIzNzk3LmpwZw%3D%3D-.webp", goodFor: ["travel_storage"] },
  { name: "Adidas Multigame 2026 Padel Bag", brand: "Adidas", category: "bag", price: 64.9, url: PR_URL + "padel-bag/p/adidas-multigame-2026-black-red-padel-bag", image: PR_IMG + "24366/120481-paletero-adidas-multigame-black-red-2026-ab1pa7u22-1500x1500-1.jpg.webp", goodFor: ["travel_storage", "frequent_player"] },
  { name: "HEAD Padel Tour Bag L", brand: "HEAD", category: "bag", price: 89.9, url: PR_URL + "padel-bag/p/head-padel-tour-bag-l-green", image: PR_IMG + "22437/JFitzzQnZ01ucBd07NxlKdKYAuLuTf-metaMzI0MjgxLmpwZw%3D%3D-.webp", goodFor: ["travel_storage", "frequent_player"] },
  { name: "Bullpadel Ease Vibe Dampeners x4", brand: "Bullpadel", category: "other", price: 14.9, notForBrand: "Babolat", url: PR_URL + "padel-accessories/p/bullpadel-ease-vibe-white-dampeners-x4", image: PR_IMG + "20221/wNXQv9Ph1nAnnAhFvTOczkPKP9uKo1-metaMTIxNjA0LWJsaXN0ZXItNHVkcy00OTUxNDEtMTUwMHgxNTAwLXZpc3RhMS5qcGcud2VicA%3D%3D-.webp", goodFor: ["comfort_joints"] },
  { name: "4ON Total Grip Spray", brand: "4ON", category: "other", price: 22.9, url: PR_URL + "padel-accessories/p/4-on-total-grip-spray-", image: PR_IMG + "750/4-on-total-grip-spray-.webp", goodFor: ["more_grip"] },
  { name: "Head Wristband Anthracite 5\"", brand: "HEAD", category: "other", price: 8.9, url: PR_URL + "padel-accessories/p/head-wristband-anthracite-5", image: PR_IMG + "17600/AO1vrFK5injkEagCwzOqEPQXoabv9Z-metaMjg1MDcwLWFuX2dyaXNfMS5qcGc%3D-.webp", goodFor: ["frequent_player"] }
];

function getPlayerNeeds() {
  const needs = new Set(["more_grip"]);
  if (["B", "C"].includes(getAnswer("joints"))) needs.add("comfort_joints");
  if (["A", "B"].includes(getAnswer("level"))) ["beginner", "frame_protection"].forEach(n => needs.add(n));
  if (["C", "D"].includes(getAnswer("frequency"))) ["frequent_player", "frame_protection", "travel_storage"].forEach(n => needs.add(n));
  return needs;
}

function recommendAccessories() {
  const needs = getPlayerNeeds();
  const topBrand = lastResults && lastResults.topThree[0] ? lastResults.topThree[0].brand : "";
  const bestByCategory = {};
  ACCESSORIES.forEach(item => {
    if (item.notForBrand && item.notForBrand === topBrand) return;
    const matched = (item.goodFor || []).filter(n => needs.has(n));
    if (!matched.length) return;
    const best = bestByCategory[item.category];
    const better = !best || matched.length > best.matched.length
      || (matched.length === best.matched.length && item.price < best.item.price);
    if (better) bestByCategory[item.category] = { item, matched };
  });
  return Object.values(bestByCategory).sort((a, b) => b.matched.length - a.matched.length).slice(0, 5);
}

function buildAccessoriesSection() {
  const picks = recommendAccessories();
  if (!picks.length) return "";
  let html = `<section class="analysis anim-in"><h2 class="analysis-title">${t("acc.title")}</h2><p class="hint">${t("acc.desc")}</p><div class="acc-grid">`;
  html += picks.map(({ item, matched }) => `<article class="acc-card">
    ${racketImageBlock(item)}
    <div class="acc-body">
      <div class="acc-category">${t("acc.cat." + item.category)}</div>
      <h3>${item.name}</h3>
      <p class="acc-why">${t("acc.why")} ${joinList(matched.map(n => t("need." + n)))}.</p>
      <div class="acc-price">${formatEuro(item.price)}</div>
      <a class="buy" href="${item.url}" target="_blank" rel="noopener">${t("card.buy")}</a>
    </div>
  </article>`).join("");
  html += `</div></section>`;
  return html;
}

// --- Upgrade check: compare your current racket against your top match ---

function buildCurrentRacketSection() {
  const known = findRacketByName(getAnswer("currentRacket"));
  return `<section class="analysis anim-in">
    <h2 class="analysis-title">${t(known ? "current.knownTitle" : "current.title")}</h2>
    <p class="hint">${t(known ? "current.knownDesc" : "current.desc")}</p>
    <input type="text" id="currentRacketInput" class="text-input" placeholder="${t("current.placeholder")}" aria-label="${t("current.placeholder")}" value="${known ? known.name : ""}" oninput="applyCurrentRacket()" autocomplete="off">
    <div id="currentRacketSuggestions" class="suggestions"></div>
    <div id="currentRacketResult"></div>
  </section>`;
}

function applyCurrentRacket() {
  const input = getElement("currentRacketInput");
  const container = getElement("currentRacketResult");
  if (!input || !container || !lastResults) return;
  const name = input.value.trim();
  renderSuggestions(input, getElement("currentRacketSuggestions"), applyCurrentRacket);
  if (!name) { container.innerHTML = ""; return; }
  const current = matchRacketQuery(name);
  if (!current) {
    container.innerHTML = searchRackets(ALL_RACKETS, name).length ? "" : `<p class="hint">${t("current.notFound")}</p>`;
    return;
  }

  const top = lastResults.topThree[0];
  const stats = [
    [t("stat.control"), current.control, top.control],
    [t("stat.power"), current.power, top.power],
    [t("stat.forgiveness"), current.forgiveness, top.forgiveness],
    [t("stat.comfort"), current.comfort, top.comfort],
    [t("stat.maneuver"), current.maneuver, top.maneuver],
    [t("stat.effect"), current.effect, top.effect]
  ];
  let html = `<h3>${t("current.vsTop")(top.name)}</h3><div class="upgrade-list">`;
  stats.forEach(([label, from, to]) => {
    const diff = Math.round((to - from) * 10) / 10;
    const cls = diff > 0.3 ? "up" : diff < -0.3 ? "down" : "same";
    const arrow = diff > 0.3 ? `+${diff}` : diff < -0.3 ? `${diff}` : "±0";
    html += `<div class="upgrade-row ${cls}"><span class="upgrade-label">${label}</span><span class="upgrade-values">${from} → ${to}</span><span class="upgrade-diff">${arrow}</span></div>`;
  });
  // Weight has no good or bad direction of its own, so it stays neutral
  const weightDiff = top.weight - current.weight;
  html += `<div class="upgrade-row same"><span class="upgrade-label">${t("stat.weight")}</span><span class="upgrade-values">${formatNumber(current.weight)} → ${formatNumber(top.weight)} g</span><span class="upgrade-diff">${weightDiff > 0 ? "+" : weightDiff < 0 ? "-" : "±"}${formatNumber(Math.abs(weightDiff))} g</span></div>`;
  html += `</div>`;
  const priceDiff = Math.round(top.price - current.price);
  html += `<p class="reason">${t("current.priceDiff")(formatEuro(priceDiff, { signed: true, decimals: 0 }))}</p>`;
  container.innerHTML = html;
}

function buildHistorySection(profile, topThree) {
  if (isSharedView) return "";
  const history = loadHistory();
  const relevant = resultsRecorded ? history.slice(0, -1) : history;
  const previous = relevant[relevant.length - 1];
  if (!previous || !previous.profile) return "";

  const statDefs = [
    [t("stat.control"), "control"],
    [t("stat.power"), "power"],
    [t("stat.forgiveness"), "forgive"],
    [t("stat.comfort"), "comfort"]
  ];
  const changes = statDefs
    .filter(([, key]) => previous.profile[key] !== profile[key])
    .map(([label, key]) => t("history.statChange")(label, previous.profile[key], profile[key]));

  const topLine = previous.topName === topThree[0].name
    ? t("history.sameTop")
    : t("history.newTop")(previous.topName, topThree[0].name);

  let html = `<section class="analysis anim-in">`;
  html += `<h2 class="analysis-title">${t("history.title")}</h2>`;
  html += `<p class="hint">${t("history.vsLast")(formatHistoryDate(previous.date))}</p>`;
  html += `<ul class="tag-list">${(changes.length ? changes : [t("history.noChange")]).map(c => `<li>${c}</li>`).join("")}</ul>`;
  html += `<p class="reason">${topLine}</p>`;
  html += `<button class="secondary" onclick="clearHistory()">${t("history.clear")}</button>`;
  html += `</section>`;
  return html;
}

// --- Partner / doubles check ---

let partnerStage = "idle"; // idle | quiz | done — lets a language switch restore the partner block
let partnerTargetId = "partnerContent"; // swapped to "inviteContent" when opened via an invite link
let invitedProfile = null; // set when this page was opened via a partner invite link
let invitedAnswers = null; // { position } from the inviter, sanitized

function startPartnerQuiz() {
  partnerAnswers = {};
  partnerCurrentQuestion = 0;
  partnerStage = "quiz";
  renderPartnerQuestion();
}

// --- Partner invite links from earlier versions still open the short doubles check ---

function decodeInviteState(str) {
  try {
    return decodeHashPayload(str);
  } catch (e) {
    return null;
  }
}

function sanitizeInvitedProfile(raw) {
  if (!raw || !Array.isArray(raw.p) || raw.p.length !== 6) return null;
  const [control, power, forgive, comfort, net, defense] = raw.p.map(v => Math.max(0, Math.min(10, Math.round((+v || 0) * 2) / 2)));
  return { control, power, forgive, comfort, net, defense };
}

function tryRestoreInvite() {
  if (!location.hash.startsWith("#invite=")) return false;
  const decoded = decodeInviteState(location.hash.slice(8));
  const profile = sanitizeInvitedProfile(decoded);
  if (!profile) return false;
  invitedProfile = profile;
  invitedAnswers = {
    position: ["A", "B", "C", "D"].includes(decoded.pos) ? decoded.pos : undefined
  };
  partnerStage = "idle";
  partnerTargetId = "partnerContent";
  getElement("inviteContent").innerHTML = `<button class="primary" onclick="startInvitedPartnerQuiz()"><span data-i18n="invite.start">${t("invite.start")}</span> <span class="arrow" aria-hidden="true">→</span></button>`;
  showScreen("invite");
  history.replaceState({ screen: "invite" }, "");
  return true;
}

function startInvitedPartnerQuiz() {
  partnerTargetId = "inviteContent";
  startPartnerQuiz();
}

// options: { animate:false, focusKey } after a toggle, { restore:true } when re-rendering for a language switch
function renderPartnerQuestion(options = {}) {
  const def = PARTNER_QUESTION_DEFS[partnerCurrentQuestion];
  const text = questionText(def.id);
  const total = PARTNER_QUESTION_DEFS.length;
  const backButton = partnerCurrentQuestion > 0
    ? `<button class="secondary" onclick="goToPreviousPartner()">${t("q.back")}</button>`
    : `<span></span>`;

  let html = `<div class="eyebrow">${t("partner.stepLabel")} ${partnerCurrentQuestion + 1}/${total}${def.multi ? t("q.multiTag") : ""}</div><h3>${text.title}</h3>`;
  if (text.hint) html += `<p class="hint">${text.hint}</p>`;

  html += answerButtons(def, partnerAnswers[def.id], "choosePartnerAnswer", "togglePartnerAnswer");
  const next = def.multi
    ? `<button class="primary" onclick="goToNextPartner()"${(partnerAnswers[def.id] || []).length ? "" : " disabled"}>${t("q.next")}</button>` : "";
  html += `<div class="actions">${backButton}${next}</div>`;

  const container = getElement(partnerTargetId);
  container.innerHTML = html;
  container.classList.toggle("no-anim", options.animate === false);
  if (options.focusKey) {
    const option = container.querySelector(`[data-key="${options.focusKey}"]`);
    if (option) option.focus({ preventScroll: true });
  } else if (!options.restore) {
    // The clicked button was replaced, so focus would otherwise fall back to <body>.
    const heading = container.querySelector("h3");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    if (container.getBoundingClientRect().top < 0) container.scrollIntoView({ block: "start" });
  }
}

function choosePartnerAnswer(choice) {
  if (Date.now() < answerLockUntil) return;
  answerLockUntil = Date.now() + 250;
  partnerAnswers[PARTNER_QUESTION_DEFS[partnerCurrentQuestion].id] = choice;
  goToNextPartner();
}

function togglePartnerAnswer(choice) {
  const def = PARTNER_QUESTION_DEFS[partnerCurrentQuestion];
  const exclusiveKeys = def.exclusive || [];
  let selected = Array.isArray(partnerAnswers[def.id]) ? partnerAnswers[def.id] : [];
  if (selected.includes(choice)) {
    selected = selected.filter(k => k !== choice);
  } else if (exclusiveKeys.includes(choice)) {
    selected = [choice];
  } else {
    selected = selected.filter(k => !exclusiveKeys.includes(k)).concat(choice);
  }
  partnerAnswers[def.id] = selected;
  renderPartnerQuestion({ animate: false, focusKey: choice });
}

function goToNextPartner() {
  if (partnerCurrentQuestion < PARTNER_QUESTION_DEFS.length - 1) {
    partnerCurrentQuestion++;
    renderPartnerQuestion();
  } else {
    finishPartnerQuiz();
  }
}

function goToPreviousPartner() {
  if (partnerCurrentQuestion > 0) {
    partnerCurrentQuestion--;
    renderPartnerQuestion();
  }
}

function getCompatibilityText(partnerProfile) {
  const mainPosition = invitedAnswers ? invitedAnswers.position : getAnswer("position");
  const partnerPosition = withAnswers(partnerAnswers, () => getAnswer("position"));
  const mainProfile = invitedProfile || (lastResults ? lastResults.profile : getUserProfile());
  const isNet = pos => pos === "C" || pos === "D";
  const isBack = pos => pos === "A";

  if (isNet(mainPosition) && isNet(partnerPosition)) return t("compat.bothNet");
  if (isBack(mainPosition) && isBack(partnerPosition)) return t("compat.bothBack");
  if ((isNet(mainPosition) && isBack(partnerPosition)) || (isBack(mainPosition) && isNet(partnerPosition))) return t("compat.complementary");
  if (Math.abs(mainProfile.power - partnerProfile.power) >= 2) return t("compat.powerControl");
  return t("compat.balanced");
}

function finishPartnerQuiz() {
  const mainProfile = invitedProfile || (lastResults ? lastResults.profile : getUserProfile());
  const partnerProfile = withAnswers(partnerAnswers, () => getUserProfile());
  partnerStage = "done";
  const partnerRanked = rankRackets(partnerAnswers);
  const partnerTop = withAnswers(partnerAnswers, () => orderByBudget(partnerRanked))[0];

  const radar = buildRadarSVG([
    { values: profileRadarValues(partnerProfile), cssClass: "radar-partner" },
    { values: profileRadarValues(mainProfile), cssClass: "radar-user" }
  ]);
  const compatText = getCompatibilityText(partnerProfile);
  const partnerCard = withAnswers(partnerAnswers, () => createAltCard(partnerTop, 0, partnerTop));
  // In invite mode, the person taking this quiz is the friend, not the inviter — swap the labels accordingly.
  const mainLabel = invitedProfile ? t("partner.partner") : t("partner.you");
  const takerLabel = invitedProfile ? t("partner.you") : t("partner.partner");

  let html = `<h3>${t("partner.resultTitle")}</h3>`;
  html += `<div class="radar-wrap">${radar}</div>`;
  html += `<div class="radar-legend"><span><i class="legend-dot legend-user"></i>${mainLabel}</span><span><i class="legend-dot legend-partner"></i>${takerLabel}</span></div>`;
  html += `<p class="reason">${compatText}</p>`;
  html += `<h3>${t(invitedProfile ? "partner.yourTop" : "partner.partnerTop")}</h3>`;
  html += partnerCard;
  if (!invitedProfile) html += `<form class="partner-add" onsubmit="event.preventDefault(); addPartnerToRound()"><input type="text" id="partnerName" class="text-input" maxlength="16" placeholder="${t("round.name")}" aria-label="${t("round.name")}" autocomplete="off"><button type="submit" class="primary">${t("round.quickAdd")}</button></form>`;
  html += `<button class="secondary" onclick="startPartnerQuiz()">${t("partner.restart")}</button>`;
  if (invitedProfile) html += `<button class="primary invite-own-test" onclick="restartApp()">${t("invite.ownTest")}</button>`;

  getElement(partnerTargetId).innerHTML = html;
  animateFillsAndScores(getElement(partnerTargetId));
}

// --- Results page ---

const RESULT_TABS = ["match", "why", "test", "game"];
let resultTab = "match";

const tabIcon = path => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const TAB_ICONS = {
  match: tabIcon('<ellipse cx="12" cy="8.5" rx="6" ry="6.5"/><path d="M12 15v6.500M10 7h.01M14 7h.01M12 10h.01"/>'),
  why: tabIcon('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14M6 12h12"/>'),
  test: tabIcon('<path d="M6 3.500h12v17H6z"/><path d="M9 9l1.500 1.500L13.500 7.500M9 15.500h6"/>'),
  game: tabIcon('<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M3 19.500c.4-3.600 2.600-5.500 5.500-5.500s5.100 1.900 5.500 5.500M16 14.500c2.800-.2 4.600 1.600 5 4.500"/>')
};

function selectTab(tab, focus) {
  resultTab = tab;
  RESULT_TABS.forEach(name => {
    const button = getElement("tab-" + name), on = name === tab;
    getElement("panel-" + name).hidden = !on;
    button.setAttribute("aria-selected", on);
    button.tabIndex = on ? 0 : -1;
    if (on && focus) button.focus({ preventScroll: true });
  });
  mountTab();
  window.scrollTo(0, 0);
}

// The map and the court need a visible container, so they are drawn when their tab opens
function mountTab() {
  if (resultTab === "why" && !getElement("resultMap").firstChild) mountCourtMap(getElement("resultMap"), { personal: true });
}

function moveTab(event) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  selectTab(RESULT_TABS[(RESULT_TABS.indexOf(resultTab) + step + RESULT_TABS.length) % RESULT_TABS.length], true);
}

function buildMapSection() {
  return `<section class="analysis map-section">
    <h2 class="analysis-title">${t("map.title")}</h2>
    <p class="hint">${t("map.desc")(RACKETS.length)}</p>
    <div id="resultMap"></div>
    <p class="map-note">${t("map.note")}</p>
    ${isSharedView ? "" : `<button class="secondary results-browse" onclick="openBrowse()">${t("results.browseCta")}</button>`}
  </section>`;
}

function showResults(options = {}) {
  const profile = getUserProfile();
  const topThree = computeTopThree();

  lastResults = { profile, topThree, mode: testMode };
  recordHistoryEntry(profile, topThree);
  saveLastResult();
  if (!isSharedView) safeRemove(DRAFT_KEY);

  getElement("quiz").classList.add("hidden");
  getElement("results").classList.remove("hidden");
  if (!options.keepScroll) {
    scrollToTop();
    history.replaceState({ screen: "results" }, "");
  }

  const sharedName = isSharedView && sharedPlayer ? escapeAttr(sharedPlayer.n) : "";
  const next = tab => `<button type="button" class="next-tab" onclick="selectTab('${tab}')"><span>${t(`tab.${tab}Next`)}</span>${STEP_ICON("M9 6l6 6-6 6")}</button>`;
  // Upgrade check, diary and round are about the viewer's own game, not a friend's shared result.
  const panels = {
    match: `<div class="results-head"><div>
        <h1>${isSharedView ? t("results.sharedTitle")(sharedName) : t("results.title")}</h1>
        <p>${t(testMode === "pro" ? "results.modePro" : "results.modeQuick")}. ${t(isSharedView ? "results.sharedDesc" : "results.desc")(RACKETS.length)}</p>
      </div><div class="results-actions">
        <button class="secondary" onclick="compareTopThree()">${t("results.compareTop")}</button>
        <button class="secondary" onclick="openShareSheet()">${t("results.share")}</button>
      </div></div>
      ${isSharedView ? buildSharedBanner() : ""}
      <div id="resultsBody"></div>${next("why")}`,
    why: `<h1 class="tab-title">${t("tab.whyTitle")}</h1>${buildMapSection()}<div id="resultsProfile"></div>${buildRefinePanel()}${buildAnswerList()}${next("test")}`,
    test: `<h1 class="tab-title">${t("tab.testTitle")}</h1>${isSharedView ? "" : buildDiary(topThree)}${buildTestGuide()}${isSharedView ? "" : buildCurrentRacketSection()}${buildAccessoriesSection()}${next("game")}`,
    game: `<h1 class="tab-title">${t("tab.gameTitle")}</h1>${isSharedView ? "" : buildRoundSection()}${buildPlayerAnalysis(profile)}${buildHistorySection(profile, topThree)}`
  };

  getElement("results").innerHTML = `<nav class="result-tabs" role="tablist" aria-label="${t("tab.label")}" onkeydown="moveTab(event)">${RESULT_TABS.map(tab =>
    `<button type="button" role="tab" id="tab-${tab}" aria-controls="panel-${tab}" aria-selected="${tab === resultTab}" tabindex="${tab === resultTab ? 0 : -1}" onclick="selectTab('${tab}')">${TAB_ICONS[tab]}<span>${t("tab." + tab)}</span></button>`).join("")}</nav>
    ${RESULT_TABS.map(tab => `<div class="result-panel" id="panel-${tab}" role="tabpanel" aria-labelledby="tab-${tab}"${tab === resultTab ? "" : " hidden"}>${panels[tab]}</div>`).join("")}
    <div class="results-foot">
      <div class="notice">${t("notice")(RACKETS.length)}</div>
      <button class="secondary restart" onclick="restartApp()">${t(isSharedView ? "restartShared" : "restart")}</button>
    </div>`;
  renderResultsBody(profile, topThree, !!options.keepScroll);
  renderRound();
  mountDiary();
  mountTab();
  animateFillsAndScores(getElement("results"), !!options.keepScroll);
  if (partnerStage === "quiz") renderPartnerQuestion({ restore: true });
  if (partnerStage === "done") finishPartnerQuiz();
}

// The shop's original photos are up to 2000px / 1 MB and load slowly or fail when many are
// requested at once (measured: 5 of 40 failed, ~5 s median) — which left tiles empty on phones.
// Images are therefore loaded as small cached thumbnails through images.weserv.nl first,
// with the original shop URL as fallback and one delayed final retry.
const IMAGE_PROXY = "https://images.weserv.nl/?url=";

function thumbnailUrl(url, size = 480) {
  if (!/^https:\/\/www\.padelreference\.com\//.test(url)) return url;
  return `${IMAGE_PROXY}${encodeURIComponent(url.replace(/^https:\/\//, ""))}&w=${size}&h=${size}&fit=inside&we&output=webp&q=82`;
}

const escapeAttr = value => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function handleImageError(img) {
  const original = img.dataset.original;
  if (original && !img.dataset.fellBack) {
    img.dataset.fellBack = "1";
    img.src = original;
    return;
  }
  if (!img.dataset.retried) {
    img.dataset.retried = "1";
    const retryUrl = (original || img.src.split("?")[0]) + "?retry=1";
    setTimeout(() => { img.src = retryUrl; }, 1500 + Math.random() * 2000);
    return;
  }
  img.parentElement.classList.add("broken");
}

// The product name is always rendered next to the image, so the image itself is decorative (alt="").
function racketImageBlock(racket, lazy = false) {
  if (racket.image) {
    const thumb = thumbnailUrl(racket.image);
    const fallback = thumb !== racket.image ? ` data-original="${escapeAttr(racket.image)}"` : "";
    return `<div class="card-image"><img src="${escapeAttr(thumb)}"${fallback} alt="" decoding="async"${lazy ? ' loading="lazy"' : ""} onerror="handleImageError(this)">${RACKET_ICON}</div>`;
  }
  return `<div class="card-image card-image-placeholder">${RACKET_ICON}</div>`;
}

// Faint court lines behind large racket photos (signature, static)
const COURT_LINES = `<svg class="court-lines" viewBox="0 0 200 250" preserveAspectRatio="none" aria-hidden="true"><rect x="14" y="14" width="172" height="222" rx="2"/><line x1="14" y1="125" x2="186" y2="125"/><line x1="14" y1="58" x2="186" y2="58"/><line x1="14" y1="192" x2="186" y2="192"/><line x1="100" y1="58" x2="100" y2="192"/></svg>`;

function courtTile(racket) {
  const fallback = racket.image ? ` data-original="${escapeAttr(racket.image)}"` : "";
  return `<div class="court-tile card-image">${COURT_LINES}<img src="${escapeAttr(thumbnailUrl(racket.image, 720))}"${fallback} alt="" decoding="async" onerror="handleImageError(this)">${RACKET_ICON}</div>`;
}

const racketMeta = racket => [
  racket.brand,
  t("shape." + racket.form),
  `${formatNumber(racket.weight)} g`,
  t("balance." + racket.balance),
  t("coreText")(t("feel." + racket.feel)),
  t("level." + racket.level)
].join(" · ");

const scoreRing = score => `<div class="score-ring" data-target="${score}"><div class="score" data-target="${score}">0/100</div></div>`;

function racketWarnings(racket) {
  const noGoLabels = violatedNoGos(racket).map(key => questionText("noGos").opts[key]);
  return (noGoLabels.length ? `<p class="nogo-warning">${t("card.noGoWarning")(joinList(noGoLabels), noGoLabels.length)}</p>` : "")
    + (racket.price > getMaxBudget() ? `<p class="nogo-warning">${t("card.overBudget")}</p>` : "");
}

// "Top match · Tested: it fits"
function placeLabel(racket, place) {
  const test = !scoringSource && playerTests.find(entry => entry.name === racket.name);
  return t("card.rank")(place) + (test ? ` · ${noteStatus(test.v)}` : "");
}

function createTopCard(racket) {
  return `<article class="recommendation top-pick anim-in">
    <div class="top-grid">
      <div class="tile-wrap">${courtTile(racket)}${saveButton(racket)}</div>
      <div class="top-main">
        <div class="rec-title">
          <div>
            <div class="rank">${placeLabel(racket, 1)}</div>
            <h2>${racket.name}</h2>
          </div>
          ${scoreRing(racket.score)}
        </div>
        <p class="rec-meta">${racketMeta(racket)}</p>
        <p class="reason">${generateTopReasonText(racket)}</p>
        ${cautionHtml(racket)}
        ${racketWarnings(racket)}
        <div class="buy-row">
          <span class="price">${formatEuro(racket.price)}</span>
          <a class="buy" href="${racket.url}" target="_blank" rel="noopener">${t("card.buy")}</a>
        </div>
        ${buildShopLinksHtml(racket)}
        <p class="source-note">${t("card.source")}. ${t("card.priceText")}</p>
      </div>
    </div>
    <div class="top-details">
      ${createStatBars(racket)}
      ${buildScoreBreakdown(racket, { open: !matchMedia("(max-width: 650px)").matches })}
    </div>
  </article>`;
}

function createAltCard(racket, index, top) {
  const name = escapeAttr(racket.name);
  return `<article class="recommendation alt-card anim-in" style="animation-delay:${index * 0.08}s">
    <div class="tile-wrap"><button type="button" class="tile-button" data-racket="${name}" onclick="openRacket(this.dataset.racket)" aria-label="${name}: ${t("card.details")}">${racketImageBlock(racket)}</button>${saveButton(racket)}</div>
    <div class="rec-title">
      <div>
        <div class="rank">${placeLabel(racket, index + 1)}</div>
        <h2>${racket.name}</h2>
      </div>
      ${scoreRing(racket.score)}
    </div>
    <p class="rec-meta">${racketMeta(racket)}</p>
    <p class="reason">${index === 0 ? generateTopReasonText(racket) : generateAlternativeText(racket, top)}</p>
    ${cautionHtml(racket)}
    ${racketWarnings(racket)}
    <div class="buy-row">
      <span class="price">${formatEuro(racket.price)}</span>
      <button type="button" class="secondary" data-racket="${name}" onclick="openRacket(this.dataset.racket)">${t("card.details")}</button>
      <a class="buy" href="${racket.url}" target="_blank" rel="noopener">${t("card.buy")}</a>
    </div>
  </article>`;
}

// Same model from an earlier season with nearly the same ratings, but clearly cheaper
function previousSeasonDeal(racket) {
  if (!racket.season) return undefined;
  const model = r => r.name.toLowerCase().replace(/\b20\d\d\b/, "").replace(/\s+/g, " ").trim();
  return RACKETS.find(r => r.season && r.season < racket.season && model(r) === model(racket)
    && FIT_STATS.reduce((sum, stat) => sum + Math.abs(r[stat] - racket[stat]), 0) <= 4
    && racket.price - r.price >= 20);
}

function similarRackets(racket, count = 3) {
  const distance = r => FIT_STATS.reduce((sum, stat) => sum + (r[stat] - racket[stat]) ** 2, 0)
    + (r.form === racket.form ? 0 : 4) + (r.balance === racket.balance ? 0 : 1)
    + Math.abs(r.hardness - racket.hardness) / 2 + Math.abs(r.price - racket.price) / 60;
  return RACKETS
    .filter(r => r.name !== racket.name && !isNearDuplicate(r, racket))
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, count);
}

// --- Racket details: one sheet for every place a racket shows up ---

function openRacket(name) {
  const racket = findRacketByName(name);
  const dialog = getElement("racketDialog");
  if (!racket || !dialog) return;
  dialog.innerHTML = buildRacketDetails(racket);
  if (!dialog.open) {
    dialog.showModal();
    // The browser's back button (and the back gesture on phones) closes the sheet
    history.pushState({ ...(history.state || { screen: "hero" }), racket: racket.name }, "");
  }
  dialog.scrollTop = 0;
  animateFillsAndScores(dialog);
}

function closeRacket() {
  if (history.state && history.state.racket) history.back();
  else getElement("racketDialog").close();
}

function compareFromDetails(name) {
  const had = compareSelection.includes(name);
  if (!had && compareSelection.length >= 3) { showToast(t("browse.compareFull")); return; }
  toggleCompare(name);
  showToast(had ? t("detail.compareRemoved") : t("detail.compareAdded")(compareSelection.length));
  const button = getElement("detailCompare");
  button.textContent = t(had ? "browse.compareAdd" : "browse.compareRemove");
}

function buildRacketDetails(racket) {
  const name = escapeAttr(racket.name);
  // On a shared result the score belongs to the person who shared it, like the rest of that page
  const onSharedResult = isSharedView && !getElement("results").classList.contains("hidden");
  const score = onSharedResult ? currentScoreFor(racket) : ownProfile ? personalScoreFor(racket) : null;
  const deal = previousSeasonDeal(racket);
  const noted = (listEntry(racket.name) || {}).v;
  const specs = [
    ["detail.shape", t("shape." + racket.form)],
    ["detail.weight", `${formatNumber(racket.weight)} g`],
    ["detail.balance", t("balance." + racket.balance)],
    ["detail.core", t("feel." + racket.feel)],
    ["detail.level", t("level." + racket.level)]
  ];
  return `<button type="button" class="dialog-close" onclick="closeRacket()" aria-label="${t("detail.close")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="top-grid">
      <div class="tile-wrap">${courtTile(racket)}${saveButton(racket)}</div>
      <div class="top-main">
        <div class="rec-title">
          <div>
            <div class="rank">${racket.season === NEWEST_SEASON ? t("detail.season")(racket.season) : racket.brand}</div>
            <h2 id="racketDialogTitle">${racket.name}</h2>
          </div>
          ${score === null ? "" : scoreRing(score)}
        </div>
        <dl class="spec-list">${specs.map(([key, value]) => `<div><dt>${t(key)}</dt><dd>${value}</dd></div>`).join("")}</dl>
        ${createStatBars(racket)}
        <div class="buy-row">
          <span class="price">${formatEuro(racket.price)}</span>
          <a class="buy" href="${racket.url}" target="_blank" rel="noopener">${t("card.buy")}</a>
          <button type="button" id="detailCompare" class="secondary" data-racket="${name}" onclick="compareFromDetails(this.dataset.racket)">${t(compareSelection.includes(racket.name) ? "browse.compareRemove" : "browse.compareAdd")}</button>
        </div>
        ${buildShopLinksHtml(racket)}
        <p class="source-note">${t("card.source")}. ${t("card.priceText")}</p>
        <details class="note-box"${noted ? " open" : ""}><summary>${t(noted ? "note.edit" : "note.form")}</summary>${buildNoteForm(racket)}</details>
      </div>
    </div>
    ${deal ? buildTipCard(deal, t("tip.older"), t("tip.olderText")(deal.season, Math.round(racket.price - deal.price))) : ""}
    <h3 class="section-title">${t("detail.similar")}</h3>
    <div class="mini-grid">${similarRackets(racket).map(miniCard).join("")}</div>`;
}

function miniCard(racket) {
  return `<button type="button" class="mini-card" data-racket="${escapeAttr(racket.name)}" onclick="openRacket(this.dataset.racket)">
    ${racketImageBlock(racket, true)}
    <b>${racket.name}</b>
    <small>${t("shape." + racket.form)} · ${formatEuro(racket.price)}</small>
  </button>`;
}

function compareTopThree() {
  if (!lastResults) return;
  compareSelection = lastResults.topThree.map(r => r.name);
  openBrowse({ showCompare: true });
}

// Search links, not direct product links: with hundreds of rackets across several shops, hardcoding
// exact product URLs can't be kept accurate (pages move, models go out of stock). A search
// query always resolves to something useful, and idealo covers many more German shops at once.
const SHOP_SEARCH_LINKS = [
  { key: "idealo", label: "idealo.de", url: q => `https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=${q}` },
  { key: "padelpoint", label: "Padel-Point.de", url: q => `https://www.padel-point.de/search?q=${q}` },
  { key: "tennispoint", label: "Tennis-Point.de", url: q => `https://www.tennis-point.de/search?q=${q}` }
];

function buildShopLinksHtml(racket) {
  const q = encodeURIComponent(racket.name);
  const links = SHOP_SEARCH_LINKS.map(shop =>
    `<a class="shop-link" href="${shop.url(q)}" target="_blank" rel="noopener">${shop.label}</a>`
  ).join("");
  return `<div class="shop-links"><span class="shop-links-label">${t("card.moreShops")}</span>${links}</div>`;
}

function formatNumber(value) {
  const str = String(value);
  return LANG === "de" ? str.replace(".", ",") : str;
}

function formatEuro(value, { signed = false, decimals = 2 } = {}) {
  const sign = value < 0 ? "−" : signed && value > 0 ? "+" : "";
  const amount = formatNumber(Math.abs(value).toFixed(decimals));
  return LANG === "de" ? `${sign}${amount}\u00a0€` : `${sign}€${amount}`;
}

function joinList(items) {
  const and = t("and");
  return items.length > 1 ? items.slice(0, -1).join(", ") + ` ${and} ` + items[items.length - 1] : items[0];
}

const STAT_LABELS = { power: "stat.power", control: "stat.control", comfort: "stat.comfort", maneuver: "stat.maneuver", effect: "stat.effect", forgiveness: "stat.forgiveness" };

// What speaks for this racket, strongest point first. Only names traits the player needs and the racket has.
function racketPros(racket) {
  const { total, ideal, target } = scoringContext();
  const pros = [];
  const named = []; // traits already covered by the comparison with the current racket
  const current = findRacketByName(getAnswer("currentRacket"));
  if (current) {
    const dislikes = getList("dislikes");
    [["A", "power"], ["B", "control"], ["C", "comfort"], ["F", "forgiveness"], ["G", "effect"]].forEach(([key, stat]) => {
      const diff = Math.round((racket[stat] - current[stat]) * 10) / 10;
      if (dislikes.includes(key) && diff >= 1) {
        pros.push(t("reason.vsCurrent")(t(STAT_LABELS[stat]), diff, current.name));
        named.push(stat);
      }
    });
    if (dislikes.includes("D") && current.weight - racket.weight >= 3) pros.push(t("reason.lighterThanCurrent")(formatNumber(current.weight - racket.weight), current.name));
    if (dislikes.includes("H") && current.price - racket.price >= 15) pros.push(t("reason.cheaperThanCurrent")(Math.round(current.price - racket.price), current.name));
  }
  if (racket.weight <= target.weight + 5 && (getAnswer("arm") === "A" || ["B", "C"].includes(getAnswer("joints")))) pros.push(t("reason.lightWeight")(formatNumber(racket.weight)));
  const shape = { A: "Round", B: "Teardrop", C: "Diamond" }[getAnswer("shapePreference")];
  if (shape === racket.form) pros.push(t("reason.shape")(t("shapePhrase." + shape)));
  FIT_STATS
    .filter(stat => !named.includes(stat) && ideal[stat] >= 0.55 && racket.fit[stat] >= 0.55 && racket[stat] >= 7)
    .sort((a, b) => total[b] * racket.fit[b] - total[a] * racket.fit[a])
    .forEach(stat => pros.push(t("reason." + stat)));
  return pros.slice(0, 3);
}

// What speaks against it, worst point first: every racket is a compromise, and hiding that helps nobody
function racketCons(racket) {
  const { total, ideal, target } = scoringContext();
  const cons = [];
  const current = findRacketByName(getAnswer("currentRacket"));
  if (current) {
    getList("dislikes").filter(key => COMPLAINT_GAIN[key] && COMPLAINT_GAIN[key](racket, current) <= 0)
      .forEach(key => cons.push({ weight: 3, text: t("con.unsolved")(optionLabel("dislikes", key), current.name) }));
    // Switching always costs something, so name the biggest loss
    const losses = FIT_STATS.map(stat => ({ stat, loss: Math.round((current[stat] - racket[stat]) * 10) / 10 })).sort((a, b) => b.loss - a.loss);
    if (losses[0].loss >= 2) cons.push({ weight: 0.3 + losses[0].loss / 10, text: t("con.loss")(t(STAT_LABELS[losses[0].stat]), formatNumber(losses[0].loss), current.name) });
  }
  FIT_STATS.forEach(stat => {
    const missing = ideal[stat] - racket.fit[stat];
    if (ideal[stat] >= 0.62 && missing > 0.2 && racket[stat] <= 7) cons.push({ weight: missing * total[stat], text: t("con.stat")(t(STAT_LABELS[stat]), formatNumber(racket[stat])) });
  });
  const weightGap = racket.weight - target.weight;
  if (weightGap > 7) cons.push({ weight: weightGap / 8, text: t("con.heavy")(formatNumber(racket.weight), targetWords(target).weight) });
  if (weightGap < -9) cons.push({ weight: -weightGap / 14, text: t("con.light")(formatNumber(racket.weight), targetWords(target).weight) });
  if (racket.hardness - target.core > 1.8) cons.push({ weight: (racket.hardness - target.core) / 2, text: t("con.hard") });
  if (target.core - racket.hardness > 1.8) cons.push({ weight: (target.core - racket.hardness) / 4, text: t("con.soft") });
  if (headHeaviness(racket) - target.head > 0.3) cons.push({ weight: (headHeaviness(racket) - target.head) * 3, text: t("con.head") });
  if (racket.level === "Advanced" && ["A", "B"].includes(getAnswer("level"))) cons.push({ weight: 0.8, text: t("con.level") });
  return cons.sort((a, b) => b.weight - a.weight).slice(0, 2).map(con => con.text);
}

function generateTopReasonText(racket) {
  const pros = racketPros(racket);
  const text = pros.length ? t("reasonTemplate")(joinList(pros)) : t("reasonFallback");
  return getBrandPrefs().includes(racket.brand) ? text + t("reasonBrand")(racket.brand) : text;
}

function cautionHtml(racket) {
  const cons = racketCons(racket);
  return `<p class="caution"><b>${t("con.label")}</b> ${cons.length ? cons.join(". ") + "." : t("con.none")}</p>`;
}

function generateAlternativeText(racket, top) {
  const stats = [
    [t("stat.control"), racket.control - top.control],
    [t("stat.power"), racket.power - top.power],
    [t("stat.forgiveness"), racket.forgiveness - top.forgiveness],
    [t("stat.comfort"), racket.comfort - top.comfort]
  ];
  const more = stats.filter(([, diff]) => diff >= 0.5).map(([label]) => label);
  const less = stats.filter(([, diff]) => diff <= -1).map(([label]) => label);

  const parts = [];
  if (more.length) parts.push(t("alt.more")(joinList(more)));
  if (less.length) parts.push(t("alt.less")(joinList(less), more.length > 0));
  const priceDiff = racket.price - top.price;
  if (priceDiff <= -15) parts.push(t("alt.cheaper")(Math.round(-priceDiff)));
  if (priceDiff >= 15) parts.push(t("alt.pricier")(Math.round(priceDiff)));
  if (racket.form !== top.form) parts.push(t("alt.shape")(t("shape." + racket.form), t("shape." + top.form)));

  return parts.length ? t("alt.template")(parts.join(" · ")) : t("alt.fallback");
}

const STAGES = {
  de: [
    { name: "Einsteiger", next: "Grundschläge (Vorhand, Rückhand, Volley) konstant ins Spiel bringen und das Spiel mit der Glaswand kennenlernen." },
    { name: "Aufsteiger", next: "Konstanz aufbauen: Bälle kontrolliert in die Mitte spielen und den Lob als Verteidigungswaffe einsetzen." },
    { name: "Fortgeschritten", next: "Positionsspiel verbessern: gemeinsam mit dem Partner ans Netz rücken und die Bandeja sicher spielen." },
    { name: "Ambitioniert", next: "Variation ins Spiel bringen: Víbora, Chiquita und bewusste Tempowechsel trainieren." },
    { name: "Leistungsspieler", next: "Feinschliff: Matchplanung, Videoanalyse deiner Spiele und gezieltes Athletiktraining." }
  ],
  en: [
    { name: "Beginner", next: "Bring the basic strokes (forehand, backhand, volley) into your game consistently and get to know the glass wall." },
    { name: "Improver", next: "Build consistency: play balls into the middle with control and use the lob as a defensive weapon." },
    { name: "Advanced", next: "Improve positioning: move up to the net together with your partner and play the bandeja confidently." },
    { name: "Ambitious", next: "Add variation to your game: practice the víbora, chiquita and deliberate tempo changes." },
    { name: "Competitive", next: "Fine-tuning: match planning, video analysis of your games and targeted athletic training." }
  ]
};

const WEAKNESS_TIPS = {
  de: {
    A: "Power: Sie kommt im Padel vor allem aus Timing und Körperrotation, nicht aus dem Arm. Trainiere den Smash mit Ganzkörperbewegung und triff den Ball am höchsten Punkt.",
    B: "Kontrolle: Spiele mehr Bälle mit mittlerem Tempo gezielt in die Mitte oder auf die Füße der Gegner. Zielübungen mit Hütchen helfen, Präzision vor Tempo zu stellen.",
    E: "Netzspiel: Kontinentalgriff, kurze Blockbewegung statt Ausholen, Schläger immer vor dem Körper. Ein Split-Step vor jedem gegnerischen Schlag verbessert dein Timing.",
    F: "Defensive: Übe das Spiel mit der Glaswand — Ball abprallen lassen, mitdrehen, danach spielen. Der hohe Lob ist deine beste Waffe, um die Gegner vom Netz zu drängen.",
    I: "Effet: Bandeja und Víbora leben vom Schnitt, nicht vom Tempo. Triff den Ball vor dem Körper mit leicht geöffneter Schlagfläche und zieh seitlich durch."
  },
  en: {
    A: "Power: In padel it mainly comes from timing and body rotation, not the arm. Train the smash with a full-body motion and hit the ball at its highest point.",
    B: "Control: Play more mid-paced balls deliberately into the middle or at your opponents' feet. Target drills with cones help prioritize precision over pace.",
    E: "Net play: Continental grip, short block motion instead of a backswing, racket always in front of your body. A split-step before every opponent shot improves your timing.",
    F: "Defense: Practice playing off the glass wall — let the ball bounce off, turn with it, then play it. The high lob is your best weapon to push opponents off the net.",
    I: "Spin: The bandeja and víbora live from slice, not pace. Meet the ball in front of you with a slightly open face and brush across it."
  }
};

function getProgressStage() {
  const steps = STAGES[LANG].length - 1;
  const level = { A: 0, B: 1, C: 2, D: 3, E: 4 }[getAnswer("level")] || 0;
  const technique = { A: 0, B: 1.3, C: 2.7, D: 4 }[getAnswer("technique")];
  const value = technique === undefined ? level : level * 0.75 + technique * 0.25;
  return { index: Math.round(value), percent: Math.max(6, Math.round(value / steps * 100)) };
}

const PLAYER_TYPES = {
  de: {
    beginner: { name: "Einsteiger mit Potenzial", text: "Du stehst noch am Anfang — jetzt zählen ein fehlerverzeihender Schläger und saubere Grundlagen." },
    power: { name: "Power-Angreifer", text: "Du suchst aktiv den Punkt, übernimmst gerne Verantwortung und willst Bälle über Kopf beenden." },
    net: { name: "Netzspieler", text: "Du fühlst dich am Netz am wohlsten und machst Punkte mit Volleys und Druck aus der Vorderposition." },
    defender: { name: "Solider Verteidiger", text: "Du spielst geduldig, bringst viele Bälle zurück und nutzt die Fehler deiner Gegner." },
    allround: { name: "Kontrollierter Allrounder", text: "Du bist variabel unterwegs und setzt auf ein ausgewogenes Spiel aus Kontrolle und Druck." }
  },
  en: {
    beginner: { name: "Beginner with potential", text: "You're still at the start — a forgiving racket and clean fundamentals matter most right now." },
    power: { name: "Power attacker", text: "You actively look for the point, like to take responsibility and want to finish balls overhead." },
    net: { name: "Net player", text: "You feel most at home at the net and score points with volleys and pressure from the front." },
    defender: { name: "Solid defender", text: "You play patiently, get a lot of balls back and capitalize on your opponents' mistakes." },
    allround: { name: "Controlled all-rounder", text: "You're flexible on court and rely on a balanced game of control and pressure." }
  }
};

function getPlayerType(profile, stageIndex) {
  const position = getAnswer("position");
  const types = PLAYER_TYPES[LANG];
  if (stageIndex === 0) return types.beginner;
  if (position === "D" || (position !== "A" && profile.power >= 9)) return types.power;
  if (position === "C") return types.net;
  if (position === "A") return types.defender;
  return types.allround;
}

const PLAYER_STRINGS = {
  de: {
    cleanTechnique: "Saubere Technik",
    practice: "Viel Spielpraxis",
    ownPace: "Eigenes Tempo im Schlag",
    cleanHits: "Treffpunkt in der Mitte",
    netPresence: "Präsenz am Netz",
    patience: "Geduld von hinten",
    flexible: "Flexibel auf beiden Positionen",
    motivation: "Motivation, besser zu werden",
    jointFocus: "Gelenkbelastung im Blick behalten",
    jointTip: "Gelenke: Unterarm und Schulter vor jeder Session aufwärmen und einen weichen Schläger mit großem Sweet Spot nutzen. Anhaltende Beschwerden ärztlich abklären lassen.",
    timingTip: "Treffpunkt: Mach bei jedem gegnerischen Schlag einen Split-Step und bereite den Schläger früh vor. Ein kurzes Handyvideo oder eine Trainerstunde zeigt schnell, warum du die Mitte verfehlst.",
    frequencyTip: "Regelmäßigkeit: Eine feste Session pro Woche bringt deutlich mehr Fortschritt als unregelmäßiges Spielen.",
    diamondBeginnerTip: "Kopfform: Diamond-Schläger verzeihen wenig. Für den Einstieg sind runde oder Teardrop-Schläger meist die bessere Wahl — der Finder berücksichtigt das bereits.",
    idea2: "Vorjahresmodelle sind oft deutlich günstiger bei nahezu gleicher Leistung.",
    idea3: "Such dir einen Partner, der gerne ans Netz geht — Verteidiger und Netzspieler ergänzen sich im Doppel ideal.",
    idea4: "Ein geduldiger Partner, der von hinten viele Bälle zurückbringt, ergänzt dein Netzspiel ideal.",
    idea5: "Führe ein kurzes Trainingstagebuch: Notiere nach jeder Session einen Schlag, der gut lief, und einen, an dem du arbeitest.",
    idea6: "Wechsle regelmäßig das Griffband — ein frisches Griffband verbessert den Halt und entlastet den Unterarm."
  },
  en: {
    cleanTechnique: "Clean technique",
    practice: "Lots of match practice",
    ownPace: "Your own pace in the shots",
    cleanHits: "Hitting the middle",
    netPresence: "Presence at the net",
    patience: "Patience from the back",
    flexible: "Flexible in both positions",
    motivation: "Motivation to improve",
    jointFocus: "Keep an eye on joint strain",
    jointTip: "Joints: Warm up your forearm and shoulder before every session and use a soft racket with a big sweet spot. Get persistent discomfort checked by a doctor.",
    timingTip: "Contact point: Do a split-step on every opponent shot and prepare your racket early. A short phone video or a coaching session quickly shows why you miss the middle.",
    frequencyTip: "Consistency: One fixed session a week brings noticeably more progress than playing irregularly.",
    diamondBeginnerTip: "Head shape: Diamond rackets forgive very little. For getting started, round or teardrop rackets are usually the better choice — the finder already accounts for that.",
    idea2: "Last year's models are often noticeably cheaper for almost the same performance.",
    idea3: "Find a partner who likes to go to the net — defenders and net players complement each other perfectly in doubles.",
    idea4: "A patient partner who retrieves a lot of balls from the back complements your net game perfectly.",
    idea5: "Keep a short training journal: after each session, note one shot that went well and one you're working on.",
    idea6: "Change your grip tape regularly — fresh grip tape improves your hold and eases strain on your forearm."
  }
};

function buildPlayerAnalysis(profile) {
  const stage = getProgressStage();
  const stages = STAGES[LANG];
  const type = getPlayerType(profile, stage.index);
  const weaknesses = getList("weakness").filter(key => key !== "H");
  const position = getAnswer("position");
  const joints = getAnswer("joints");
  const S = PLAYER_STRINGS[LANG];
  const weaknessTags = questionText("weakness").tags;
  const tipsDict = WEAKNESS_TIPS[LANG];

  const strengths = [];
  if (["C", "D"].includes(getAnswer("technique"))) strengths.push(S.cleanTechnique);
  if (["C", "D"].includes(getAnswer("frequency"))) strengths.push(S.practice);
  if (getAnswer("swing") === "C") strengths.push(S.ownPace);
  if (position === "C" || position === "D") strengths.push(S.netPresence);
  if (position === "A") strengths.push(S.patience);
  if (position === "B") strengths.push(S.flexible);
  if (!strengths.length) strengths.push(S.motivation);

  const focusAreas = weaknesses.map(key => weaknessTags[key]);
  if (getAnswer("technique") === "A") focusAreas.push(S.cleanHits);
  if (joints === "B" || joints === "C") focusAreas.push(S.jointFocus);

  const tips = weaknesses.map(key => tipsDict[key]);
  if (["A", "B"].includes(getAnswer("technique"))) tips.push(S.timingTip);
  if (joints === "B" || joints === "C") tips.push(S.jointTip);
  if (["A", "B"].includes(getAnswer("frequency"))) tips.push(S.frequencyTip);
  if (["A", "B"].includes(getAnswer("level")) && getAnswer("shapePreference") === "C") tips.push(S.diamondBeginnerTip);

  const ideas = [];
  if (["A", "B"].includes(getAnswer("budget"))) ideas.push(S.idea2);
  if (position === "A") ideas.push(S.idea3);
  if (position === "C" || position === "D") ideas.push(S.idea4);
  if (["C", "D"].includes(getAnswer("frequency"))) ideas.push(S.idea5);
  ideas.push(S.idea6);

  let html = `<section class="player-analysis anim-in">`;
  html += `<h2 class="analysis-title">${t("player.typeTitle")(type.name)}</h2>`;
  html += `<p class="reason">${type.text}</p>`;

  html += `<div class="stage">`;
  html += `<div class="stage-head"><span>${t("player.stageLabel")}</span><b>${stages[stage.index].name}</b></div>`;
  html += `<div class="stage-track"><div class="stage-fill" data-target="${stage.percent}" style="width:0%"></div></div>`;
  html += `<div class="stage-labels">${stages.map((s, i) => `<span${i === stage.index ? ` class="active"` : ""}>${s.name}</span>`).join("")}</div>`;
  html += `<p class="hint"><b>${t("player.nextStep")}</b> ${stages[stage.index].next}</p>`;
  html += `</div>`;

  html += `<div class="analysis-columns">`;
  html += `<div><h3>${t("player.strengths")}</h3><ul class="tag-list">${strengths.map(s => `<li>${s}</li>`).join("")}</ul></div>`;
  html += `<div><h3>${t("player.focus")}</h3><ul class="tag-list tag-list-focus">${(focusAreas.length ? focusAreas : [t("player.noFocus")]).map(s => `<li>${s}</li>`).join("")}</ul></div>`;
  html += `</div>`;

  if (tips.length) {
    html += `<h3>${t("player.tips")}</h3>`;
    html += `<ol class="tip-list">${tips.slice(0, 6).map(tip => `<li>${tip}</li>`).join("")}</ol>`;
  }
  html += `<h3>${t("player.ideas")}</h3>`;
  html += `<ul class="tip-list">${ideas.slice(0, 4).map(i => `<li>${i}</li>`).join("")}</ul>`;
  html += `</section>`;
  return html;
}

// --- PWA install prompt (Chrome/Android only; iOS has no such API) ---

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  renderOwnCorner();
});

async function installApp() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  renderOwnCorner();
}

// Share links are untrusted input: only keep answers that are valid for a known question.
function sanitizeAnswers(raw) {
  const clean = {};
  if (!raw || typeof raw !== "object") return clean;
  QUICK_QUESTION_DEFS.concat(PRO_EXTRA_QUESTION_DEFS, LEGACY_QUESTION_DEFS).forEach(def => {
    const value = raw[def.id];
    if (value === undefined || value === null) return;
    if (def.range || def.duel) {
      const n = Math.round(+value);
      if (n >= 1 && n <= (def.duel ? 5 : 10)) clean[def.id] = n;
    } else if (def.racketSearch) {
      const match = findRacketByName(value);
      if (match) clean[def.id] = match.name;
      else if (value === "none" || value === "other") clean[def.id] = value;
    } else if (def.multi) {
      const list = (Array.isArray(value) ? value : [value]).filter(key => def.opts.includes(key));
      if (list.length) clean[def.id] = [...new Set(list)];
    } else if (def.opts.includes(value)) {
      clean[def.id] = value;
    }
  });
  return clean;
}

function tryRestoreSharedResult() {
  if (!location.hash.startsWith("#r=")) return false;
  const link = splitShareHash(location.hash.slice(3));
  const decoded = decodeShareState(link.code);
  if (!decoded || typeof decoded !== "object") return false;
  const cleanAnswers = sanitizeAnswers(decoded.a);
  if (!Object.keys(cleanAnswers).length) return false;
  if (ownProfile && link.code === encodeShortState(ownProfile.a, ownProfile.m, ownProfile.r)) {
    history.replaceState({ screen: "results" }, "", location.pathname + location.search);
    openLastResult();
    return true;
  }
  sharedPlayer = { n: link.name, c: link.code, t: link.tests };
  playerTests = decodeTests(link.tests);
  resultTab = "match";
  answers = cleanAnswers;
  testMode = decoded.m === "pro" ? "pro" : "quick";
  activeQuestions = questionsFor(testMode);
  refineWeights = sanitizeRefine(decoded.r);
  isSharedView = true;
  resultsRecorded = false;
  partnerStage = "idle";
  partnerTargetId = "partnerContent";
  invitedProfile = null;
  invitedAnswers = null;
  showScreen("results");
  showResults();
  return true;
}

// Real combinatorics of the Pro quiz's single-answer questions comfortably clears this —
// kept as a round, defensible floor rather than the actual (much larger) number.
const POSSIBLE_MATCHES = 10000;

function renderHeroStats(animate = true) {
  const brands = new Set(RACKETS.map(r => r.brand)).size;
  const format = n => n.toLocaleString(LANG === "de" ? "de-DE" : "en-US");
  const stats = [
    [RACKETS.length, "hero.statRackets", ""],
    [brands, "hero.statBrands", ""],
    [POSSIBLE_MATCHES, "hero.statMatches", "+"]
  ];
  getElement("heroStats").innerHTML = stats.map(([n, key, suffix]) =>
    `<div class="hero-stat"><b data-count="${n}" data-suffix="${suffix}">${format(n)}${suffix}</b><span data-i18n="${key}">${t(key)}</span></div>`
  ).join("");
  if (!animate || prefersReducedMotion()) return;
  getElement("heroStats").querySelectorAll("[data-count]").forEach(el => {
    const target = +el.getAttribute("data-count");
    const suffix = el.getAttribute("data-suffix") || "";
    const start = performance.now();
    const tick = now => {
      const progress = Math.min(1, (now - start) / 1100);
      el.textContent = format(Math.round((1 - Math.pow(1 - progress, 3)) * target)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    el.textContent = "0";
    requestAnimationFrame(tick);
    setTimeout(() => { el.textContent = format(target) + suffix; }, 1500);
  });
}

// Hero visual: one real racket from the finder on a large court-white tile
// or the top match of a returning player
let heroFeatureRacket = null;
function renderHeroFeature() {
  const container = getElement("heroFeature");
  if (!container) return;
  if (!heroFeatureRacket) {
    // the Oxdog photo has a dark studio background that doesn't sit on the light tile
    const pool = RACKETS.filter(r => r.image && r.name !== "Oxdog Ultimate Court 2026");
    heroFeatureRacket = pool[Math.floor(Math.random() * pool.length)];
  }
  const own = ownProfile && findRacketByName(ownProfile.top);
  const r = own || heroFeatureRacket;
  const key = `${LANG}|${r ? r.name : ""}|${own ? personalScoreFor(r) : ""}`;
  if (!r || container.dataset.shown === key) return;
  container.dataset.shown = key;
  container.innerHTML = `
    <button type="button" class="hero-feature-tile" data-racket="${escapeAttr(r.name)}" onclick="openRacket(this.dataset.racket)" aria-label="${escapeAttr(r.name)}: ${t("card.details")}">
      ${COURT_LINES}
      <img src="${escapeAttr(thumbnailUrl(r.image, 720))}" alt="" onerror="this.remove()">
    </button>
    <figcaption><b>${r.name}</b><span>${own ? t("own.top")(personalScoreFor(r)) : `${t("shape." + r.form)} · ${formatNumber(r.weight)} g`} · ${formatEuro(r.price)}</span></figcaption>`;
}

// New season on the home page: four models from different brands, a fresh mix per visit
let homeNewPicks = null;
function renderHomeNew() {
  const fresh = RACKETS.filter(r => r.season === NEWEST_SEASON);
  if (!homeNewPicks) {
    const shuffled = fresh.map(r => [Math.random(), r]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
    const oneEach = shuffled.filter((r, i) => shuffled.findIndex(other => other.brand === r.brand) === i);
    homeNewPicks = oneEach.concat(shuffled.filter(r => !oneEach.includes(r))).slice(0, 4);
  }
  getElement("homeNew").innerHTML = `<div class="section-head">
      <h2 class="section-title">${t("home.newTitle")(NEWEST_SEASON)}</h2>
      <button type="button" class="link-btn" onclick="openBrowse({ filters: { season: '${NEWEST_SEASON}' } })">${t("home.newAll")(fresh.length)}</button>
    </div>
    <div class="mini-grid">${homeNewPicks.map(miniCard).join("")}</div>`;
}

function renderHome() {
  renderHeroFeature();
  renderResume();
  renderOwnCorner();
}

// Returning visitors: the main button opens the last result, a link continues an unfinished quiz
function renderResume() {
  const draft = loadSaved(DRAFT_KEY);
  const label = getElement("startBtn").querySelector("[data-i18n]");
  label.dataset.i18n = ownProfile ? "own.open" : "hero.cta";
  label.textContent = t(label.dataset.i18n);
  let html = "";
  if (draft) {
    const saved = answers, savedQuestions = activeQuestions;
    answers = draft.a;
    activeQuestions = questionsFor(draft.m);
    const total = getVisibleQuestions().length;
    const open = getVisibleQuestions().findIndex(def => answers[def.id] === undefined);
    const position = open < 0 ? draft.q : Math.min(draft.q, open);
    answers = saved;
    activeQuestions = savedQuestions;
    html += `<button type="button" class="link-btn" onclick="resumeQuiz()">${t("home.resumeQuiz")(Math.min(position + 1, total), total)}</button>`;
  }
  if (ownProfile) {
    html += `<button type="button" class="link-btn" onclick="openModeSelect()">${t("own.retake")}</button>`;
  }
  getElement("heroResume").innerHTML = html;
}

function restoreFromHash() {
  if (tryRestoreSharedResult() || tryRestoreInvite()) return;
  if (/^#(r|invite)=/.test(location.hash)) showToast(t("share.invalid"));
}

// Called by index.html once all scripts are loaded
function boot() {
  ownProfile = loadSaved(LAST_KEY);
  if (ownProfile && !findRacketByName(ownProfile.top)) ownProfile.top = "";
  playerTests = ownTests();
  checkNews();
  renderHeroStats();
  renderHomeNew();
  renderHomeMap();
  renderHome();
  applyStaticTranslations();
  const dialog = getElement("racketDialog");
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeRacket(); });
  dialog.addEventListener("click", event => { if (event.target === dialog) closeRacket(); });
  getElement("langToggle").textContent = LANG === "de" ? "EN" : "DE";
  restoreFromHash();
  window.addEventListener("hashchange", restoreFromHash);
}
