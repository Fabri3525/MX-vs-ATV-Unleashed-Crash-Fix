const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const readline = require('readline');

// ===============================
// BASE DE DATOS DE VERIFICACIÓN
// ===============================
const baseDeDatos = {
    "FS01.pak": "b97ec333eab492701d103f5c533bab1d",
    "FS02.pak": "a28c431018ccddfbf522779a52f45fbf",
    "FS03.pak": "3f285f145e00b46e31ec1eafd7f97b33",
    "FS04.pak": "e6dc2aebf7b6876f75b26504f4f406fe",
    "FS05.pak": "608cc0cd435eb6edf8e10e96d2cb42fa",
    "FS06.pak": "972746262cb6af15715fad62bc748901",
    "FS08.pak": "8b6fca675d38efa330cabf75171c6d28",
    "FS09.pak": "936e888f3693183b4303899350df66b4",
    "FS10.pak": "0c928e05667b01270c68acc6743386dd",
    "FS11.pak": "1f4892d3c0698f481185474803f30a95",
    "FS12.pak": "dd31ab3202c2aa8ce955610e9200b325",
    "FS13.pak": "c243f01176c888bc9a169f6615c2a223",
    "MC01.pak": "04006053e4d5c2e03289ed462fa68357",
    "MC03.pak": "c7366f6252b3d762df63ea80031a6713",
    "MC04.pak": "2188798c42eb9e995b25b4bc2cb39e36",
    "MC05.pak": "e87fe581efb86d445d23c79ac3736479",
    "MC06.pak": "347618c8d84fc5c0c45ef876891512b5",
    "MC07.pak": "e03d61bf0b998b0170774d512c5edfd1",
    "MC08.pak": "e2ebf208f09fff5365e62d312b35bd17",
    "MC09.pak": "95da3720059e7660c8e52f1ebe8204f8",
    "MC10.pak": "ccc1940ebe9f4981e087b7f7622b2c4f",
    "Nat01.pak": "9fccbb4652437149cb7e531e7711fe19",
    "Nat02.pak": "21638afcdefccc28b74631348affae12",
    "Nat03.pak": "369e6e7f0716284b079922226f5bc384",
    "Nat04.pak": "16beab585ed84dcb9696c256e87e9171",
    "Nat05.pak": "bc3e1863a43755b7afff6b5733bc2d33",
    "Nat06.pak": "e2dfebc89a92db7225927cb6d681223a",
    "Nat07.pak": "091d57f85f6d911fcccf6cb63d3cf132",
    "Nat08.pak": "7845843f626595945487ce09572eb548",
    "Nat09.pak": "8e2aa777ad7879b0d977a4978f8ef6cb",
    "Nat10.pak": "b54c76584a22fefcf95a431f7346d6ba",
    "Nat11.pak": "45dd8071e7fd19b62c5a0bcef2c7bce6",
    "Nat12.pak": "62fc2527186e27568156712807ca45c2",
    "Nat13.pak": "24401a7572298a5577145c04aaf76fd0",
    "Nat14.pak": "742df36863782179fe7070cd26649bb2",
    "Nat15.pak": "60a46f8feb106507e678eeb776b4306e",
    "Nat16.pak": "3f6f19833819fa7ef4065e7458600f78",
    "Nat17.pak": "29ca2ea7f1dfe40372040263bf067f20",
    "Nat19.pak": "fa58f33a39733ef2198658d8d224e918",
    "SM01.pak": "7d85788e9fa1d95777d2a493a173fad0",
    "SM03.pak": "972015f6125d15ae3ee496f3361d49e4",
    "SX01.pak": "7a037a79f03a25ca4429bbf0244998c0",
    "SX02.pak": "e2698967aedf6b122bc9fd7e7f87b0c6",
    "SX03.pak": "720c06333d428f94b030d53cef2d908a",
    "SX04.pak": "24f4f4db721e1bc03709aac4746d2efe",
    "SX05.pak": "33019ea557cb8e6cb28ef4d44c991595",
    "SX06.pak": "175c0e259cbd98149786244498e9f589",
    "SX07.pak": "1bb40532608e566db08859a7394eedab",
    "SX08.pak": "a83792b280a509ee87217eac5465daee",
    "SX09.pak": "8347779d2b85e450f9c962f918e9ffb9",
    "SX10.pak": "fea982cad8e74d2aed0bbf4f79a9c5d8",
    "SX11.pak": "b434cfb6c4ec9da0a92f0e269d21e642",
    "SX12.pak": "c31e0edbe622146cada58538da737c8f",
    "SX13.pak": "feab6f69e95901b47796b0958aad7900",
    "SX14.pak": "0a0fda1fdce3ba427b1a409a31a2ee3b",
    "SX16.pak": "0e89f1a96e648ed2f2c47ecb2b6bed14",
    "SX17.pak": "8946ff6027228197184ce06cab7de332",
    "SX18.pak": "721451c76e7003d986fe1f5667c97cf7",
    "SX19.pak": "72862649108b761caa724d16534ca2c0",
    "SX20.pak": "9081acc356f7cf8a10dba9d1612c58ea"
};

// ===============================
// CONFIGURACIÓN HEX
// ===============================
const searchHex = [
    '4e756d6265724f6653756e466c617265733d31',
    '4e756d6265724f6653756e466c617265733d32'
];

const replaceHex = '4e756d6265724f6653756e466c617265733d30';

// ===============================
// UBICACIONES PREDEFINIDAS
// ===============================
const ubicaciones = {
    1: "C:\\Program Files (x86)\\Steam\\steamapps\\common\\MX vs. ATV Unleashed\\data",
    2: "C:\\GOG Games\\MX vs. ATV Unleashed\\data",
    3: "C:\\Program Files (x86)\\THQ\\MX vs ATV Unleashed\\data"
};

// ===============================
// FUNCIONES
// ===============================
function calcularMD5(buffer) {
    return crypto.createHash('md5').update(buffer).digest('hex');
}

function reemplazarHex(buffer, searchList, replaceHexValue) {

    let contenidoHex = buffer.toString('hex');
    let modificado = false;

    searchList.forEach(search => {
        if (contenidoHex.includes(search)) {
            contenidoHex = contenidoHex.split(search).join(replaceHexValue);
            modificado = true;
        }
    });

    if (modificado) {
        return Buffer.from(contenidoHex, 'hex');
    }

    return null;
}

function procesarArchivo(rutaArchivo) {

    const nombreArchivo = path.basename(rutaArchivo);

    try {
        const buffer = fs.readFileSync(rutaArchivo);
        const md5 = calcularMD5(buffer);

        console.log(`\nVerifying ${nombreArchivo}`);

        if (md5 === baseDeDatos[nombreArchivo]) {

            console.log("MD5 verified");

            const nuevoBuffer = reemplazarHex(buffer, searchHex, replaceHex);

            if (nuevoBuffer) {
                fs.writeFileSync(rutaArchivo, nuevoBuffer);
                console.log("File successfully modified");
            }

        } else {
            console.log("MD5 mismatch");
        }

    } catch (error) {
        console.log(`Processing error ${nombreArchivo}:`, error.message);
    }
}

async function procesarDirectorio(carpeta) {

    console.log(`\nProcessing folder: ${carpeta}`);

    const archivos = fs.readdirSync(carpeta);

    const archivosValidos = archivos.filter(file => file in baseDeDatos);

    if (archivosValidos.length === 0) {
        console.log("\nNo valid files found.");
    } else {
        archivosValidos.forEach(file => {
            procesarArchivo(path.join(carpeta, file));
        });
    }

    console.log("\nProcess completed");

    console.log("\nPress ENTER to exit")

    await new Promise(resolve => rl.question("", resolve));

    rl.close();
}

// ===============================
// MENÚ
// ===============================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function MENU() {

console.log("=================================");
console.log("[1]  Steam");
console.log("[2]  GOG");
console.log("[3]  Retail");
console.log("[4]  Manually choose folder");
console.log("=================================");

rl.question("Type a number (1-4) and press ENTER: ", (opcion) => {

    if (["1", "2", "3"].includes(opcion)) {

        const carpeta = ubicaciones[opcion];

        if (!fs.existsSync(carpeta)) {
            console.log("\nThe path does not exist. Please select the 'data' folder manually.\n");
            MENU();
            return;
        }

        procesarDirectorio(carpeta);

    } else if (opcion === "4") {

        rl.question("\nEnter the path for the 'data' folder: ", (carpetaManual) => {

            if (!fs.existsSync(carpetaManual)) {
                console.log("\nThe path does not exist.\n");
                MENU();
                return;
            }

            procesarDirectorio(carpetaManual);
        });

    } else {
        console.log("\nInvalid option\n");
        MENU();
    }
});
}

MENU();