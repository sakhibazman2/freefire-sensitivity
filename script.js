
// FREE FIRE SENSITIVITY GENERATOR V5

const phoneModels = {
    "Realme": [
        "Realme 12 Plus", "Realme 12 Pro",
        "Realme 12 Pro Plus", "Realme Narzo 70 Pro",
        "Realme Narzo 70", "Realme GT 6",
        "Realme GT Neo 3", "Realme C55",
        "Realme 13", "Realme 13 Plus",
        "Realme 13 Pro", "Realme 13 Pro Plus",
        "Realme C65", "Realme C67", "Realme P1"
    ],

    "Redmi": [
        "Redmi Note 13", "Redmi Note 13 Pro",
        "Redmi Note 12", "Redmi 13C",
        "Redmi 12 5G", "Redmi K50", "Redmi K70",
        "Redmi Note 11", "Redmi Note 12 Pro",
        "Redmi Note 14", "Redmi Note 14 Pro",
        "Redmi 10", "Redmi 13 5G"
    ],

    "POCO": [
        "POCO X6 Pro", "POCO X6",
        "POCO M6 Pro", "POCO F5",
        "POCO F6", "POCO C65",
        "POCO X3 Pro", "POCO X5 Pro",
        "POCO X7", "POCO X7 Pro",
        "POCO F5 Pro", "POCO F6 Pro"
    ],

    "Samsung": [
        "Samsung Galaxy A15", "Samsung Galaxy A25",
        "Samsung Galaxy A35", "Samsung Galaxy A55",
        "Samsung Galaxy S23", "Samsung Galaxy S24",
        "Samsung Galaxy A14", "Samsung Galaxy A16",
        "Samsung Galaxy A34", "Samsung Galaxy A54",
        "Samsung Galaxy S22", "Samsung Galaxy S23 Ultra",
        "Samsung Galaxy S24 Ultra", "Samsung Galaxy M14",
        "Samsung Galaxy M34", "Samsung Galaxy M55"
    ],

    "Vivo": [
        "Vivo T3", "Vivo T3x",
        "Vivo V30", "Vivo V29", "Vivo Y200",
        "Vivo T2", "Vivo T2 Pro", "Vivo T3 Pro",
        "Vivo V27", "Vivo V40", "Vivo V40 Pro",
        "Vivo Y28", "Vivo Y36", "Vivo Y100",
        "Vivo X100"
    ],

    "OPPO": [
        "OPPO Reno 11", "OPPO Reno 11 Pro",
        "OPPO A78", "OPPO F25 Pro",
        "OPPO A17", "OPPO A38", "OPPO A58",
        "OPPO A79", "OPPO F21 Pro",
        "OPPO Reno 10", "OPPO Reno 12",
        "OPPO Reno 12 Pro", "OPPO Find X7"
    ],

    "OnePlus": [
        "OnePlus Nord CE 4", "OnePlus Nord 3",
        "OnePlus 12", "OnePlus 11R",
        "OnePlus 9R", "OnePlus 10R",
        "OnePlus 11", "OnePlus 12R",
        "OnePlus Nord 4", "OnePlus Nord CE 3",
        "OnePlus Nord CE 3 Lite", "OnePlus 13"
    ],

    "iQOO": [
        "iQOO Z9", "iQOO Neo 9 Pro",
        "iQOO 12", "iQOO Z7 Pro",
        "iQOO Z6", "iQOO Neo 7",
        "iQOO Neo 7 Pro", "iQOO Neo 9",
        "iQOO 11", "iQOO 13",
        "iQOO Z9x", "iQOO Z10"
    ],

    "Infinix": [
        "Infinix GT 20 Pro", "Infinix Note 40",
        "Infinix Hot 40 Pro", "Infinix Hot 30",
        "Infinix Hot 50", "Infinix Note 30",
        "Infinix Note 50", "Infinix Zero 30",
        "Infinix GT 10 Pro"
    ],

    "Tecno": [
        "Tecno Pova 6 Pro", "Tecno Camon 30",
        "Tecno Spark 20 Pro", "Tecno Spark 20",
        "Tecno Pova 5", "Tecno Pova 6",
        "Tecno Camon 20", "Tecno Camon 30 Pro",
        "Tecno Spark 30"
    ],

    "Motorola": [
        "Moto G84", "Moto Edge 50 Pro",
        "Moto G54", "Moto G34",
        "Moto G32", "Moto G64",
        "Moto G85", "Moto Edge 40",
        "Moto Edge 50", "Moto Edge 50 Fusion",
        "Moto Edge 60"
    ],

    "Nothing": [
        "Nothing Phone 1", "Nothing Phone 2",
        "Nothing Phone 2a", "Nothing Phone 2a Plus",
        "Nothing Phone 3", "Nothing Phone 3a",
        "Nothing Phone 3a Pro"
    ],

    "HONOR": [
        "HONOR X7b", "HONOR X8b",
        "HONOR X9b", "HONOR X9c",
        "HONOR 90", "HONOR 200",
        "HONOR 200 Pro", "HONOR Magic 6 Pro",
        "HONOR Magic 7 Pro"
    ],

    "Huawei": [
        "Huawei P30", "Huawei P40",
        "Huawei P50", "Huawei Nova 9",
        "Huawei Nova 10", "Huawei Nova 11",
        "Huawei Nova 12", "Huawei Mate 50",
        "Huawei Mate 60"
    ],

    "ASUS": [
        "ASUS ROG Phone 5", "ASUS ROG Phone 6",
        "ASUS ROG Phone 7", "ASUS ROG Phone 8",
        "ASUS ROG Phone 9", "ASUS Zenfone 10",
        "ASUS Zenfone 11 Ultra"
    ],

    "Other": []
};


// SAVED SAMPLE PROFILES
const profiles = {
    "realme 12 plus": [190,185,180,170,95,150],
    "realme 12 pro": [188,183,178,168,93,148],
    "realme narzo 70 pro": [192,186,181,171,96,152],
    "redmi note 13": [185,180,175,165,90,145],
    "redmi note 13 pro": [188,182,177,167,92,147],
    "samsung galaxy a15": [180,175,170,160,85,140],
    "samsung galaxy a25": [185,180,175,165,90,145],
    "samsung galaxy a35": [190,185,180,170,95,150],
    "samsung galaxy a55": [192,187,182,172,97,152],
    "vivo t3": [195,190,185,175,100,155],
    "poco x6 pro": [192,187,182,172,97,153]
};


// ESTIMATED PROFILE FOR OTHER PHONES
function createEstimatedProfile(brand, model) {
    const bases = {
        "Realme":188, "Redmi":185, "POCO":192,
        "Samsung":180, "Vivo":190, "OPPO":185,
        "OnePlus":192, "iQOO":193, "Infinix":185,
        "Tecno":180, "Motorola":185, "Nothing":190,
        "HONOR":185, "Huawei":180, "ASUS":193,
        "Other":180
    };

    const name = (brand + model).toLowerCase();
    let hash = 0;

    for (let i = 0; i < name.length; i++) {
        hash = (hash * 31 + name.charCodeAt(i)) % 1000;
    }

    const general = Math.max(
        0,
        Math.min(200, (bases[brand] || 180) + (hash % 9) - 4)
    );

    return [
        general,
        general - 5,
        general - 10,
        general - 20,
        general - 95,
        general - 40
    ].map(value => Math.max(0, Math.min(200, value)));
}


// RAM, FPS AND GAMEPLAY ADJUSTMENT
function adjustSensitivity(settings, ram, fps, style) {
    let adjustment = 0;

    if (ram <= 3) adjustment -= 2;
    else if (ram >= 8) adjustment += 1;

    if (fps <= 30) adjustment -= 3;
    else if (fps >= 90) adjustment += 2;

    const styles = {
        "onetap": [3,2,1,0,0,0],
        "drag": [5,3,2,1,0,0],
        "balanced": [0,0,0,0,0,0]
    };

    const extra = styles[style] || styles["balanced"];

    return settings.map((value, index) =>
        Math.max(0, Math.min(200,
            value + adjustment + extra[index]
        ))
    );
}


// APP START
document.addEventListener("DOMContentLoaded", function() {

    const brand = document.getElementById("brand");
    const model = document.getElementById("model");
    const modelList = document.getElementById("modelList");
    const result = document.getElementById("result");

    const ramInput = document.getElementById("ram");
    const fpsInput = document.getElementById("fps");
    const styleInput = document.getElementById("style");

    if (!brand || !model || !modelList || !result ||
        !ramInput || !fpsInput || !styleInput) {
        console.error("Missing HTML element. Check your HTML IDs.");
        return;
    }

    // SHOW PHONE MODELS WHEN BRAND CHANGES
    brand.addEventListener("change", function() {
        modelList.innerHTML = "";
        model.value = "";

        const phones = phoneModels[brand.value] || [];

        phones.forEach(function(phone) {
            const option = document.createElement("option");
            option.value = phone;
            modelList.appendChild(option);
        });
    });


    // GENERATE SENSITIVITY
    window.generateSensitivity = function() {

        const selectedBrand = brand.value;
        const selectedModel = model.value.trim();

        if (!selectedBrand || !selectedModel) {
            alert("Please select your brand and phone!");
            return;
        }

        const phones = phoneModels[selectedBrand] || [];

        const matched = phones.find(phone =>
            phone.toLowerCase() === selectedModel.toLowerCase()
        );

        if (!matched) {
            result.innerHTML = `
                <h2>MODEL NOT FOUND</h2>
                <p>Please choose a model from the suggestions.</p>
            `;
            return;
        }

        const saved = profiles[matched.toLowerCase()];

        const baseSettings = saved ||
            createEstimatedProfile(selectedBrand, matched);

        const ram = Number(ramInput.value);
        const fps = Number(fpsInput.value);
        const style = styleInput.value;

        const settings = adjustSensitivity(
            baseSettings, ram, fps, style
        );

        const names = [
            "General",
            "Red Dot",
            "2X Scope",
            "4X Scope",
            "Sniper",
            "Free Look"
        ];

        window.currentValues = settings;

        let output = `
            <h2>🔥 YOUR SENSITIVITY</h2>
            <h3>${matched}</h3>
            <p>${saved ? "Saved sample profile" : "Estimated starting profile"}</p>
            <p>RAM: ${ram} GB | FPS: ${fps}</p>
            <p>Style: ${style}</p>
            <hr>
        `;

        names.forEach((name, index) => {
            output += `<p>${name}: <b>${settings[index]}</b></p>`;
        });

        output += `
            <p>These are estimated starting values. Test them in training mode.</p>
            <button onclick="copySettings()">📋 COPY SETTINGS</button>
        `;

        result.innerHTML = output;
    };


    // COPY SETTINGS
    window.copySettings = function() {

        if (!window.currentValues) {
            alert("Generate settings first!");
            return;
        }

        const names = [
            "General", "Red Dot", "2X Scope",
            "4X Scope", "Sniper", "Free Look"
        ];

        const copiedText = names.map((name, index) =>
            name + ": " + window.currentValues[index]
        ).join("\n");

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(copiedText)
                .then(() => alert("Settings copied!"))
                .catch(() => alert("Copy failed. Try again."));
        } else {
            alert("Clipboard unavailable in this preview.");
        }
    };

});
