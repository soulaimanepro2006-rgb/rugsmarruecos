const products = [
    {
        id: 18,
        title: "Masterpiece Beni Ouarain - Heritage Edition",
        category: "beni-ouarain",
        price: 45000,
        priceUSD: 4500,
        image: "assets/images/2.png",
        image: "assets/images/3 (1).jpeg",
        images: [
            "assets/images/3 (1).jpeg",
            "assets/images/3 (4).jpeg",
            "assets/images/3 (5).jpeg",
            "assets/images/4 (2).jpeg"
        ],
        desc: "An exceptional masterpiece of Moroccan craftsmanship. This Heritage Edition Beni Ouarain rug is hand-woven by master artisans using the finest High Atlas wool. Featuring timeless geometric motifs, it represents the pinnacle of luxury and traditional Berber art. Each knot is a testament to centuries of heritage, providing unparalleled warmth and a sophisticated aesthetic to your space."
    },
    {
        id: 17,
        title: "Traditional Reed Hassira Mat",
        category: "berber",
        price: 32000,
        priceUSD: 3200,
        image: "assets/images/2.png",
        images: [
            "assets/images/2.png",
            "assets/images/IMG_4577.png",
            "assets/images/IMG_4598.png",
            "assets/images/IMG_3275.jpeg",
            "assets/images/IMG_3276.jpeg",
            "assets/images/IMG_3277.jpeg"
        ],
        desc: "A beautifully handwoven traditional Moroccan reed mat (Hassira) with stunning geometric patterns. Ideal for a culturally rich, authentic feel in large living areas."
    },
    {
        id: 1,
        title: "Authentic Beni Ouarain Rug - 2x3m",
        category: "beni-ouarain",
        price: 31000,
        priceUSD: 3100,
        image: "assets/images/222.jpeg",
        images: [
            "assets/images/222.jpeg",
            "assets/images/333.jpeg",
            "assets/images/444.jpeg",
            "assets/images/555.jpeg",
            "assets/images/666.jpeg"
        ],

        desc: "A stunning authentic Beni Ouarain rug hand-woven with 100% natural wool. Features classic dark geometric lines over a cream background. Perfect for modern and minimalist interiors."
    },
    {
        id: 4,
        title: "Royal Red Moroccan Rug - 2.5x3.5m",
        category: "handmade",
        price: 31000,
        priceUSD: 3100,
        image: "assets/images/1.jpeg",
        images: [
            "assets/images/1.jpeg",
            "assets/images/0.jpeg",
            "assets/images/22.jpeg",
            "assets/images/11.jpeg"
        ],
        desc: "Exquisite handmade Moroccan carpet featuring rich red and gold tones with intricate traditional patterns. Adds warmth, luxury, and heritage to any space."
    },
    {
        id: 3,
        title: "Vibrant Kilim Flatweave - 1.5x2.5m",
        category: "kilim",
        price: 31000,
        priceUSD: 3100,
        image: "assets/images/001.jpeg",
        images: [
            "assets/images/001.jpeg",
            "assets/images/002.jpeg",
            "assets/images/003.jpeg"
        ],
        desc: "A beautiful lightweight Kilim rug characterized by a tapestry woven design and bright, vivid colors. Ideal for dining areas, hallways, or eclectic living rooms."
    },
    {
        id: 2,
        title: "Classic Atlas Berber Rug - 2x3m",
        category: "berber",
        price: 32000,
        priceUSD: 3200,
        image: "assets/images/0001.jpeg",
        images: [
            "assets/images/0001.jpeg",
            "assets/images/0002.jpeg",
            "assets/images/0003.jpeg"
        ],
        desc: "Hand-knotted in the High Atlas Mountains. This classic Berber rug blends earthy tones and abstract motifs, providing exceptional durability and cozy texture."
    },
    {
        id: 5,
        title: "Minimalist Beni Ouarain - 1.5x2m",
        category: "beni-ouarain",
        price: 32000,
        priceUSD: 3200,
        image: "assets/images/00001.jpeg",
        images: [
            "assets/images/00001.jpeg",
            "assets/images/00002.jpeg",
            "assets/images/00003.jpeg"
        ],
        desc: "A smaller sized Beni Ouarain rug, featuring subtle diamond patterns and extremely plush wool. Perfect for bedrooms or smaller reading nooks."
    },
    {
        id: 6,
        title: "Premium Hand-knotted Red Carpet - 3x4m",
        category: "handmade",
        price: 31500,
        priceUSD: 3150,
        image: "assets/images/0001.jpeg",
        images: [
            "assets/images/0001.jpeg",
            "assets/images/0002.jpeg",
            "assets/images/0003.jpeg"
        ],
        desc: "An oversized, highly detailed masterpiece. This red and gold handmade carpet is the ultimate statement piece for a luxurious, expansive living room."
    },
    {
        id: 7,
        title: "Vintage Berber Rug Azilal - 1.7x2.5m",
        category: "berber",
        price: 35000,
        priceUSD: 3500,
        image: "assets/images/00001.jpeg",
        images: [
            "assets/images/00001.jpeg",
            "assets/images/00002.jpeg",
            "assets/images/00003.jpeg"
        ],
        desc: "Authentic vintage Azilal rug displaying colorful abstract symbols on an ivory wool background. A lively piece of art for your home."
    },
    {
        id: 8,
        title: "Large Authentic Kilim - 2x3m",
        category: "kilim",
        price: 35000,
        priceUSD: 3500,
        image: "assets/images/a.jpeg",
        images: [
            "assets/images/a.jpeg",
            "assets/images/aa.jpeg",
            "assets/images/aaa.jpeg"
        ],
        desc: "A large scale Kilim rug featuring intricate multicolored geometric stripes. Highly durable and reversible."
    },
    {
        id: 9,
        title: "Thick Wool Beni Ouarain - 2.5x3.5m",
        category: "beni-ouarain",
        price: 20000,
        priceUSD: 2000,
        image: "assets/images/bb (1).jpeg",
        images: [
            "assets/images/bb (1).jpeg",
            "assets/images/bb (2).jpeg"
        ],
        desc: "Extra plush and thick woolen Beni Ouarain rug designed to bring maximum coziness to your living or sleeping spaces."
    },
    {
        id: 10,
        title: "Traditional Zanafi Kilim - 1.5x2m",
        category: "kilim",
        price: 20000,
        priceUSD: 2000,
        image: "assets/images/c.jpeg",
        images: [
            "assets/images/c.jpeg",
            "assets/images/cc.jpeg",
            "assets/images/ccc.jpeg",
            "assets/images/cccc.jpeg",
            "assets/images/ccccc.jpeg"
        ],
        desc: "Featuring the stunning black and white woven patterns of the Zanafi region, mimicking Beni Ouarain designs but in a flatweave texture."
    },
    {
        id: 11,
        title: "Luxury Crimson Hand-Woven Rug - 2x2.5m",
        category: "handmade",
        price: 36000,
        priceUSD: 3600,
        image: "assets/images/d.jpeg",
        images: [
            "assets/images/d.jpeg",
            "assets/images/dd.jpeg",
            "assets/images/ddd.jpeg",
            "assets/images/dddd.jpeg",
            "assets/images/ddddd.jpeg"
        ],
        desc: "Deep crimson tones mixed with golden threads. Perfect for an eclectic or traditionally styled space that needs a pop of vibrant color."
    },
    {
        id: 12,
        title: "Boho Chic Berber Style - 1.8x2.8m",
        category: "berber",
        price: 34000,
        priceUSD: 3400,
        image: "assets/images/eeee.jpeg",
        images: [
            "assets/images/eeee.jpeg",
            "assets/images/ee.jpeg",
            "assets/images/eee.jpeg",
            "assets/images/e.jpeg"
        ],
        desc: "Bohemian inspired Berber style carpet with fringed edges and soft earthy tones. Adds effortless charm and character."
    },
    {
        id: 13,
        title: "Oversized Beni Ouarain - 3x4.5m",
        category: "beni-ouarain",
        price: 30000,
        priceUSD: 3000,
        image: "assets/images/f.jpeg",
        images: [
            "assets/images/f.jpeg",
            "assets/images/ff.jpeg",
            "assets/images/fff.jpeg",
            "assets/images/ffff.jpeg"
        ],
        desc: "A massive Beni Ouarain carpet designed for large living rooms, lounges, and luxury spaces seeking warmth and premium styling."
    },
    {
        id: 14,
        title: "Earthy Kilim Runner - 0.8x3m",
        category: "kilim",
        price: 19000,
        priceUSD: 1900,
        image: "assets/images/M.JPG",
        images: [
            "assets/images/M.JPG"
        ],
        desc: "A long flatweave runner with warm terracotta, mustard, and olive green details. Ideal for corridors and entryways."
    },
    {
        id: 15,
        title: "Geometric Red Atlas Rug - 1.5x2.5m",
        category: "handmade",
        price: 25000,
        priceUSD: 2500,
        image: "assets/images/N.JPG",
        images: [
            "assets/images/N.JPG",
            "assets/images/NN.JPG",
            "assets/images/NNN.JPG"
        ],
        desc: "Bold blocky geometric symbols presented in a vibrant red and deep gold composition. Expertly hand-woven by Atlas artisans."
    },
    {
        id: 16,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/k.JPG",
        images: [
            "assets/images/k.JPG",
            "assets/images/kk.JPG",
            "assets/images/kkk.JPG",
            "assets/images/kkkk.JPG"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 19,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/l.JPG",
        images: [
            "assets/images/l.JPG",
            "assets/images/ll.JPG",
            "assets/images/lll.JPG"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 20,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/q.jpeg",
        images: [
            "assets/images/q.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 21,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/r.jpeg",
        images: [
            "assets/images/r.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 22,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/t.jpeg",
        images: [
            "assets/images/t.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 23,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/o.jpeg",
        images: [
            "assets/images/o.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 24,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/i.jpeg",
        images: [
            "assets/images/i.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 25,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/w.jpeg",
        images: [
            "assets/images/w.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 26,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/u.jpeg",
        images: [
            "assets/images/u.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 27,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/y.jpeg",
        images: [
            "assets/images/y.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 28,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/01.jpeg",
        images: [
            "assets/images/01.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 29,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/04.jpeg",
        images: [
            "assets/images/04.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 30,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/9.jpeg",
        images: [
            "assets/images/9.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 31,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/8.jpeg",
        images: [
            "assets/images/8.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 32,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/7.jpeg",
        images: [
            "assets/images/7.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 33,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/6.jpeg",
        images: [
            "assets/images/6.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 34,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/5.jpeg",
        images: [
            "assets/images/5.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 35,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/3.jpeg",
        images: [
            "assets/images/3.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },
    {
        id: 36,
        title: "Cozy Shag Berber Rug - 2x3m",
        category: "berber",
        price: 18000,
        priceUSD: 1800,
        image: "assets/images/2.jpeg",
        images: [
            "assets/images/2.jpeg"
        ],
        desc: "Incredibly thick and luxurious shag-style Berber rug. Feels like walking on clouds with its 100% natural high-pile wool finishing."
    },


];
