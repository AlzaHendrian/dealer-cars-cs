const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Daftar subdomain yang akan dibuild
const subdomains = [
  { name: 'main', hostname: 'geelyandalan.co.id' },
  { name: 'tiara', hostname: 'tiara.geelyandalan.co.id' },
  { name: 'wildan', hostname: 'wildan.geelyandalan.co.id' },
  { name: 'feby', hostname: 'feby.geelyandalan.co.id' }
];

// Fungsi untuk build setiap subdomain
function buildSubdomain(subdomain) {
  console.log(`Building for ${subdomain.hostname}...`);
  
  // Buat .env.local sementara
  const envContent = `NEXT_PUBLIC_HOSTNAME=${subdomain.hostname}`;
  fs.writeFileSync('.env.local', envContent);
  
  try {
    // Build Next.js
    execSync('npm run build', { stdio: 'inherit' });
    
    // Export static files
    execSync('npm run export', { stdio: 'inherit' });
    
    // Buat direktori untuk subdomain
    const outDir = path.join(__dirname, 'out-dist', subdomain.name);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    
    // Pindahkan file dari out ke direktori subdomain
    const sourceDir = path.join(__dirname, 'out');
    const files = fs.readdirSync(sourceDir);
    
    files.forEach(file => {
      const sourcePath = path.join(sourceDir, file);
      const destPath = path.join(outDir, file);
      
      if (fs.existsSync(destPath)) {
        if (fs.lstatSync(destPath).isDirectory()) {
          fs.rmSync(destPath, { recursive: true, force: true });
        } else {
          fs.unlinkSync(destPath);
        }
      }
      
      fs.renameSync(sourcePath, destPath);
    });
    
    console.log(`✅ Completed build for ${subdomain.hostname}`);
  } catch (error) {
    console.error(`❌ Error building for ${subdomain.hostname}:`, error.message);
  } finally {
    // Hapus folder out jika ada
    if (fs.existsSync(path.join(__dirname, 'out'))) {
      fs.rmSync(path.join(__dirname, 'out'), { recursive: true, force: true });
    }
  }
}

// Hapus folder out-dist jika ada
if (fs.existsSync(path.join(__dirname, 'out-dist'))) {
  fs.rmSync(path.join(__dirname, 'out-dist'), { recursive: true, force: true });
}

// Build untuk setiap subdomain
subdomains.forEach(subdomain => {
  buildSubdomain(subdomain);
});

// Hapus .env.local
if (fs.existsSync('.env.local')) {
  fs.unlinkSync('.env.local');
}

console.log('🎉 All builds completed!');
console.log('Check the out-dist folder for the built files.');