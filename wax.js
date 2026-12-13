// cotizar: true  -> muestra "COTIZAR PRECIO" y NO se vende al precio
// cotizar: false -> se muestra y se vende al precio, igual que los vapes
const listaProductosWax = [
    // ==================================================================================
    // ================================== SECCIÓN WAX ===================================
    // ==================================================================================
    
    // ========== PRODUCTOS WAX ACTIVOS ==========
    { id: 124, categoria: 'wax', activo: true, orden: 0, agotado: false, cotizar: false, nombre: "Paqueterías", modelo: "Coste de Envío", precio: 400, img: "img/vapes/paqueteria.jpeg", sabores: [] },
    { id: 101, categoria: 'wax', activo: true, orden: 1, agotado: false, cotizar: false, nombre: "Ace Ultra 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_2g.jpeg", sabores: [] },
    { id: 102, categoria: 'wax', activo: true, orden: 2, agotado: false, cotizar: false, nombre: "Ace Ultra X Packman 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_x_packman_2g.jpeg", sabores: [] },
    { id: 103, categoria: 'wax', activo: false, orden: 3, agotado: false, cotizar: false, nombre: "Cookies 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/cookies_2g.jpeg", sabores: [] },
    { id: 104, categoria: 'wax', activo: true, orden: 4, agotado: false, cotizar: false, nombre: "Luigi 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/luigi_2g.jpeg", sabores: [] },
    { id: 105, categoria: 'wax', activo: true, orden: 5, agotado: true, cotizar: false, nombre: "Packman 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/packman_2g.jpeg", sabores: [] },
    { id: 106, categoria: 'wax', activo: false, orden: 6, agotado: false, cotizar: false, nombre: "Pack woods 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/packwoods_2g.jpeg", sabores: [] },
    { id: 107, categoria: 'wax', activo: true, orden: 7, agotado: false, cotizar: false, nombre: "Big Chief",  modelo: "2 Gramos", precio: 250, img: "img/wax/bigchief.webp", sabores: [] },
    { id: 108, categoria: 'wax', activo: true, orden: 8, agotado: false, cotizar: false, nombre: "Muhameds 3.5g",  modelo: "3 Gramos", precio: 250, img: "img/wax/muhameds.webp", sabores: [] },
    { id: 110, categoria: 'wax', activo: true, orden: 9, agotado: false, cotizar: false, nombre: "Muhameds X Cookies",  modelo: "2 Gramos", precio: 250, img: "img/wax/cookies_x_muhameds.webp", sabores: [] },
    { id: 111, categoria: 'wax', activo:  false, orden: 9, agotado: false, cotizar: false, nombre: "Rick and Morty 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/rick_and_morty.webp", sabores: [] },

        // ========== PRODUCTOS WAX NUEVOS ==========
    { id: 112, categoria: 'wax', activo: true, orden: 12, agotado: false, cotizar: false, nombre: "Escobars P&J 3G",  modelo: "3 Gramos", precio: 150, img: "img/wax/escobars_p&j_3g.jpeg", sabores: [] },
    { id: 113, categoria: 'wax', activo: false, orden: 13, agotado: false, cotizar: false, nombre: "Luigi + Pre 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/luigi_pre_2g.jpeg", sabores: [] },
    { id: 114, categoria: 'wax', activo: true, orden: 14, agotado: false, cotizar: false, nombre: "Cookies 1G", modelo: "1 Gramo", precio: 150, img: "img/wax/cookies_1g.jpeg", sabores: [] },
    { id: 115, categoria: 'wax', activo: true, orden: 15, agotado: false, cotizar: false, nombre: "Ace Ultra Rose 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_rose_2g.jpeg", sabores: [] },
    { id: 116, categoria: 'wax', activo: true, orden: 16, agotado: false, cotizar: false, nombre: "420 Turbo 12G",  modelo: "12 Gramos", precio: 300, img: "img/wax/420_turbo_12g.jpeg", sabores: [] },
    { id: 117, categoria: 'wax', activo: true, orden: 17, agotado: false, cotizar: true, nombre: "Backpack Boyz X Runtz",  modelo: "COTIZAR", precio: 250, img: "img/wax/backpack_x_runtz.jpeg", sabores: [] },
    { id: 118, categoria: 'wax', activo: true, orden: 18, agotado: false, cotizar: false, nombre: "Snooze Pillows 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/snooze_pillows_2g.jpeg", sabores: [] },
    { id: 119, categoria: 'wax', activo: true, orden: 19, agotado: false, cotizar: false, nombre: "Push 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/push_2g.jpeg", sabores: [] },
    { id: 120, categoria: 'wax', activo: true, orden: 20, agotado: false, cotizar: false, nombre: "Big Ripper 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/big_ripper_2g.jpeg", sabores: [] },
    { id: 121, categoria: 'wax', activo: true, orden: 21, agotado: false, cotizar: false, nombre: "Whole Melt 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/whole_melt_2g.jpeg", sabores: [] },
    { id: 122, categoria: 'wax', activo: true, orden: 22, agotado: false, cotizar: false, nombre: "Lebowski 2G",  modelo: "2 Gramos", precio: 250, img: "img/wax/lebowski_2g.jpeg", sabores: [] },
    { id: 123, categoria: 'wax', activo: true, orden: 23, agotado: false, cotizar: false, nombre: "Pulse 5G",  modelo: "5 Gramos", precio: 250, img: "img/wax/pulse_5g.jpeg", sabores: [] },
    { id: 125, categoria: 'wax', activo: true, orden: 24, agotado: false, cotizar: false, nombre: "Waka Monster 5G", modelo: "5 Gramos", precio: 275, img: "img/wax/waka_monster_5g.jpeg", sabores: [] }
];