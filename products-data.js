// ===============================
// NOVA FASHION - PRODUCT CATALOGUE
// ===============================
// ONE place to manage every product.
//
//  * price       -> number in DH (e.g. 450). Leave null to show "PRICE ON REQUEST".
//                   Prices were NOT provided with the product images, so none were invented.
//  * description -> optional text shown in the product details popup (leave "" to hide).
//  * tag         -> optional badge on the card (e.g. "NEW"). Omit to show no badge.
//  * position    -> optional CSS object-position used to frame the image inside the card.
//  * fit         -> optional "contain" for wide images that should never be cropped.
//
// To add a product: drop its photo in images/products/<folder>/ and add one line below.

const CATEGORIES = ["Men", "Women", "Accessories", "Unisex"];

const products = [
    {"id": "men-black-jean-jacket", "name": "Black Jean Jacket", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/black-jean-jacket.jpg", "thumb": "images/products/male/thumbs/black-jean-jacket.jpg", "width": 2517, "height": 3775},
    {"id": "women-fur-jacket", "name": "Fur Jacket", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/fur-jacket.jpg", "thumb": "images/products/female/thumbs/fur-jacket.jpg", "width": 4000, "height": 6000},
    {"id": "accessories-head-scarf", "name": "Head Scarf", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/head-scarf.jpg", "thumb": "images/products/accessories/thumbs/head-scarf.jpg", "width": 4480, "height": 6720},
    {"id": "unisex-white-sweater", "name": "White Sweater", "category": "Unisex", "section": "unisex", "price": null, "description": "", "image": "images/products/unisex/white-sweater.jpg", "thumb": "images/products/unisex/thumbs/white-sweater.jpg", "width": 1800, "height": 2400},
    {"id": "men-grey-turtleneck-men", "name": "Grey Turtleneck", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/grey-turtleneck-men.jpg", "thumb": "images/products/male/thumbs/grey-turtleneck-men.jpg", "width": 3648, "height": 5472},
    {"id": "women-pink-hoodie", "name": "Pink Hoodie", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/pink-hoodie.jpg", "thumb": "images/products/female/thumbs/pink-hoodie.jpg", "width": 3746, "height": 5373},
    {"id": "accessories-earing", "name": "Earrings", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/earing.jpg", "thumb": "images/products/accessories/thumbs/earing.jpg", "width": 4480, "height": 5600, "position": "center 35%"},
    {"id": "unisex-zip-sweater", "name": "Zip Sweater", "category": "Unisex", "section": "unisex", "price": null, "description": "", "image": "images/products/unisex/zip-sweater.jpg", "thumb": "images/products/unisex/thumbs/zip-sweater.jpg", "width": 640, "height": 853},
    {"id": "men-white-shirt", "name": "White Shirt", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/white-shirt.jpg", "thumb": "images/products/male/thumbs/white-shirt.jpg", "width": 3574, "height": 4468},
    {"id": "women-orange-top", "name": "Orange Top", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/orange-top.jpg", "thumb": "images/products/female/thumbs/orange-top.jpg", "width": 3944, "height": 7008},
    {"id": "accessories-bag", "name": "Bag", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/bag.jpg", "thumb": "images/products/accessories/thumbs/bag.jpg", "width": 3944, "height": 7008, "position": "center 50%"},
    {"id": "unisex-2-faced-jacket", "name": "2-Faced Jacket", "category": "Unisex", "section": "unisex", "price": null, "description": "", "image": "images/products/unisex/2-faced-jacket.jpg", "thumb": "images/products/unisex/thumbs/2-faced-jacket.jpg", "width": 1080, "height": 1350, "position": "center 45%"},
    {"id": "men-bleu-jeans-oversized-fit", "name": "Blue Jeans Oversized Fit", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/bleu-jeans-oversized-fit.jpg", "thumb": "images/products/male/thumbs/bleu-jeans-oversized-fit.jpg", "width": 3638, "height": 5458},
    {"id": "women-red-hoodie", "name": "Red Hoodie", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/red-hoodie.jpg", "thumb": "images/products/female/thumbs/red-hoodie.jpg", "width": 3616, "height": 5424},
    {"id": "accessories-channel-hat", "name": "Channel Hat", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/channel-hat.jpg", "thumb": "images/products/accessories/thumbs/channel-hat.jpg", "width": 4480, "height": 5600},
    {"id": "unisex-oversized-trousers", "name": "Oversized Trousers", "category": "Unisex", "section": "unisex", "price": null, "description": "", "image": "images/products/unisex/oversized-trousers.jpg", "thumb": "images/products/unisex/thumbs/oversized-trousers.jpg", "width": 600, "height": 700, "position": "center 40%"},
    {"id": "men-brown-chinos-trousers", "name": "Brown Chinos Trousers", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/brown-chinos-trousers.jpg", "thumb": "images/products/male/thumbs/brown-chinos-trousers.jpg", "width": 4672, "height": 7008},
    {"id": "women-blue-jeans", "name": "Blue Jeans", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/blue-jeans.jpg", "thumb": "images/products/female/thumbs/blue-jeans.jpg", "width": 4000, "height": 6000},
    {"id": "accessories-sun-glasses", "name": "Sunglasses", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/sun-glasses.jpg", "thumb": "images/products/accessories/thumbs/sun-glasses.jpg", "width": 5600, "height": 4000, "fit": "contain"},
    {"id": "men-white-t-shirt", "name": "White T-Shirt", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/white-t-shirt.jpg", "thumb": "images/products/male/thumbs/white-t-shirt.jpg", "width": 6520, "height": 9780, "position": "center 28%"},
    {"id": "women-black-skirt", "name": "Black Skirt", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/black-skirt.jpg", "thumb": "images/products/female/thumbs/black-skirt.jpg", "width": 4000, "height": 6000, "position": "center 45%"},
    {"id": "accessories-black-cap", "name": "Black Cap", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/black-cap.jpg", "thumb": "images/products/accessories/thumbs/black-cap.jpg", "width": 4160, "height": 5200},
    {"id": "men-quarterzip-black-shirt", "name": "Quarter-Zip Black Shirt", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/quarterzip-black-shirt.jpg", "thumb": "images/products/male/thumbs/quarterzip-black-shirt.jpg", "width": 1500, "height": 1500},
    {"id": "women-white-top", "name": "White Top", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/white-top.jpg", "thumb": "images/products/female/thumbs/white-top.jpg", "width": 2391, "height": 3347},
    {"id": "accessories-white-cap", "name": "White Cap", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/white-cap.jpg", "thumb": "images/products/accessories/thumbs/white-cap.jpg", "width": 5424, "height": 8144},
    {"id": "men-varcity-jacket", "name": "Varsity Jacket", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/varcity-jacket.jpg", "thumb": "images/products/male/thumbs/varcity-jacket.jpg", "width": 4000, "height": 6000, "position": "center 62%"},
    {"id": "women-grey-zip-hoodie", "name": "Grey Zip Hoodie", "category": "Women", "section": "female", "price": null, "description": "", "image": "images/products/female/grey-zip-hoodie.jpg", "thumb": "images/products/female/thumbs/grey-zip-hoodie.jpg", "width": 3108, "height": 4928},
    {"id": "accessories-scarf", "name": "Scarf", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/scarf.jpg", "thumb": "images/products/accessories/thumbs/scarf.jpg", "width": 3448, "height": 4310},
    {"id": "men-chinos-trousers", "name": "Chinos Trousers", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/chinos-trousers.jpg", "thumb": "images/products/male/thumbs/chinos-trousers.jpg", "width": 4160, "height": 6240},
    {"id": "accessories-neckless", "name": "Necklace", "category": "Accessories", "section": "accessories", "price": null, "description": "", "image": "images/products/accessories/neckless.jpg", "thumb": "images/products/accessories/thumbs/neckless.jpg", "width": 5152, "height": 7728, "position": "center 30%"},
    {"id": "men-white-t-shirt-comfort-fit", "name": "White T-Shirt Comfort Fit", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/white-t-shirt-comfort-fit.jpg", "thumb": "images/products/male/thumbs/white-t-shirt-comfort-fit.jpg", "width": 3456, "height": 4320, "position": "center 30%"},
    {"id": "men-brown-belt", "name": "Brown Belt", "category": "Men", "section": "male", "price": null, "description": "", "image": "images/products/male/brown-belt.jpg", "thumb": "images/products/male/thumbs/brown-belt.jpg", "width": 2592, "height": 3888, "position": "center 72%"}
];

// Dashboard changes are shared with the storefront on the same browser/origin.
const NOVA_CATALOG_KEY = 'nova-catalog-v1';
const originalProducts = products.map(p => ({...p}));
try {
    const saved = JSON.parse(localStorage.getItem(NOVA_CATALOG_KEY));
    if (Array.isArray(saved)) products.splice(0, products.length, ...saved);
} catch (_) {}
