import promptSync from 'prompt-sync';
import qr from 'qr-image';
import fs from 'fs';
const prompt = promptSync();

    const url = prompt("saisir l'url a convertir en QR code:");
    const nom = prompt("saisir le nom de l'image:");
    if (!fs.existsSync(`./url_img/${nom}.png`)) {
        const qr_svg = qr.image(url, { type: 'png' });
        qr_svg.pipe(fs.createWriteStream(`./url_img/${nom}.png`));
        console.log(`qr-code image creer avec succes sous le nom de : ${nom}.png`);
    }else if (fs.existsSync(`./url_img/${nom}.png`))
        {
        console.log("l'image existe deja");
    }else{
        console.log("erreur de creation de l'image");
    }

































//import inquirer from 'inquirer';
// import qr from 'qr-image';
// import fs from 'fs';

//inquirer
    // .prompt([
    //     {
    //         message: `saisir l'url a convertir en QR code`,
    //         name: 'url',
    //     },
    //     {
    //         message: `saisir le nom de l'image`,
    //         name: 'nom',
    //     },
    // ])

    // .then((answers) => {
    //     const url = answers.url;
    //     const qr_svg = qr.image(url, { type: 'png' });
    //     qr_svg.pipe(fs.createWriteStream(`./url_img/${answers.message1}.png`));
    //     console.log(`QR code generated and saved as url_img/${answers.message1}.png`);
    // })
    // .catch((error) => {
    //     console.error('Error:', error);
    // });


