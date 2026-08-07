const fs = require('fs');
const https = require('https');
const path = require('path');

const downloads = {
  "public/images/hero/hero-bg.jpg": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
  "public/images/agents/agent-1.jpg": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  "public/images/agents/agent-2.jpg": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  "public/images/agents/agent-3.jpg": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
  "public/images/properties/p1-1.jpg": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p1-2.jpg": "https://images.unsplash.com/photo-1502672260266-1c1e59fe8415?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p2.jpg": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p3.jpg": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p4.jpg": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p5.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p6.jpg": "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p7.jpg": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p8.jpg": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p9.jpg": "https://images.unsplash.com/photo-1502672260266-1c1e59fe8415?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p10.jpg": "https://images.unsplash.com/photo-1493809842364-78f7308cdd62?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p11.jpg": "https://images.unsplash.com/photo-1568605114967-8130f3a36e1f?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p12.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p13.jpg": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p14.jpg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p15.jpg": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p16.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p17.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p18.jpg": "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p19.jpg": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p20.jpg": "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p21.jpg": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p22.jpg": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p23.jpg": "https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=800&q=80",
  "public/images/properties/p24.jpg": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
  "public/images/home-interior.jpg": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80"
};

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function run() {
  const tasks = Object.entries(downloads).map(([dest, url]) => {
    return download(url, path.join(__dirname, dest))
      .then(() => console.log(`Downloaded ${dest}`))
      .catch((e) => console.error(`Error downloading ${dest}:`, e));
  });
  
  await Promise.all(tasks);
  console.log("All downloads complete!");
}

run();
