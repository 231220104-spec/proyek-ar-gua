let modelGun, modelCar;
let selectedModel;
let placedObjects = [];
let mySound; // 1. Variabel untuk suara

function preload() {
  // Load Model
  modelGun = loadModel('H&K USP 45 Game.obj', true);
  modelCar = loadModel('Koenigsegg.obj', true);
  
  // 2. Load Audio (Pastikan Anda upload file mp3, misalnya 'tap.mp3')
  // Jika nama file Anda beda, ganti nama di dalam tanda kutip ini
  soundFormats('mp3', 'ogg');
  mySound = loadSound('ayhelp.mp3'); 
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  selectedModel = modelGun;
  
  // Tombol UI
  let btn1 = createButton('Pilih Pistol');
  btn1.position(10, 10); // Saya atur posisi biar rapi
  btn1.mousePressed(() => selectedModel = modelGun);
  
  let btn2 = createButton('Pilih Mobil');
  btn2.position(100, 10);
  btn2.mousePressed(() => selectedModel = modelCar);
}

function draw() {
  clear(); // Transparan untuk AR
  
  // 3. PENGATURAN CAHAYA (Wajib ada untuk specularMaterial)
  ambientLight(100); 
  // Cahaya utama dari kanan atas
  directionalLight(255, 255, 255, 1, 1, -1); 
  // Cahaya tambahan yang mengikuti mouse (efek dramatis)
  pointLight(255, 255, 255, mouseX - width/2, mouseY - height/2, 200);

  for (let obj of placedObjects) {
    push();
    translate(obj.x, obj.y, obj.z);
    
    // Animasi Melayang & Berputar
    let hover = sin(frameCount * 0.05) * 15;
    translate(0, hover, 0);
    rotateY(frameCount * 0.02);
    rotateX(frameCount * 0.01); // Tambah sedikit rotasi X biar keren

    // 4. VISUAL POLISH: Ganti Material
    noStroke(); // Hilangkan garis hitam kasar
    
    // Syarat Tugas: Ganti normalMaterial dengan specularMaterial
    // normalMaterial(); // <-- INI SAYA MATIKAN (Komentar)
    
    specularMaterial(255, 50, 50); // Warna Merah Metalik (bisa diganti RGB-nya)
    shininess(100); // Tingkat kilap (makin besar makin tajam pantulannya)
    
    scale(1.5); 
    model(obj.modelType);
    pop();
  }
}

function mousePressed() {
  // Cek agar tidak klik tombol (klik di area canvas saja)
  if (mouseY > 50) {
    
    // 5. AUDIO: Bunyikan suara saat tap
    if (mySound && mySound.isLoaded()) {
      mySound.play();
    }
    
    placedObjects.push({
      x: mouseX - width / 2,
      y: mouseY - height / 2,
      z: -300,
      modelType: selectedModel
    });
  }
}