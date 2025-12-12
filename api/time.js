export default function handler(req, res) {
    // Date Actuelle
    const currentTime = new Date().toLocaleTimeString('fr-FR')

    // city --> headers : Edge
    const city = (req.headers && req.headers['x-vercel-ip-city']) ? req.headers['x-vercel-ip-city'] : 'Localhost';
    
    // response
    res.status(200).json({
        time : currentTime,
        city : city
    });
}



