export default async function handler(req, res) {
  const isWhatsApp = req.headers['x-requested-with'] === 'com.whatsapp' || req.headers['x-requested-with'] === 'com.whatsapp.w4b'
  
  if (isWhatsApp) {
    res.send(showHTML(req.query.userid))
  } else {
    res.json({ status: false })
  }
}

function showHTML(user) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verifikasi</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #111;
            color: #fff;
            font-family: Arial, sans-serif;
        }

        .message {
            font-size: 20px;
            font-weight: 600;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="message" id="message">Memeriksa verifikasi...</div>

    <script>
        const message = document.getElementById('message');
        const verified = localStorage.getItem('user');
        const user = ${JSON.stringify(user)};

        if (verified) {
            localStorage.setItem('user', user);
            
            message.textContent = 'Anda sudah verifikasi sebelumnya: ' + verified.split('@')[0];
        } else {
            localStorage.setItem('user', user);

            message.textContent = 'Verifikasi berhasil: ' + user.split('@')[0];
        }
    <\/script>
</body>
</html>
`;
}