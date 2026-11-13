import React, {useState} from 'react';

const questions = [
 {q:'Sebuah kapal bergerak 12 km ke timur lalu 5 km ke utara. Berapa jarak lurus dari titik awal?', opts:['13 km','17 km','7 km','60 km'], a:0, explain:'Gunakan Teorema Pythagoras: √(12² + 5²) = √169 = 13 km.'},
 {q:'Sebuah peta memiliki skala 1 : 用', opts:[''], a:0, explain:''}
];
const lessons = [
 {title:'Pythagoras: Menjelajah Terumbu Karang', body:'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi lainnya: a² + b² = c².', example:'Jika dua sisi siku-siku panjangnya 6 m dan 8 m, sisi miringnya √(36 + 64) = 10 m.'},
 {title:'Perbandingan dan Skala Peta Laut', body:'Skala membandingkan jarak pada peta dengan jarak sebenarnya. Samakan satuan sebelum menghitung.', example:'Skala 1 : 100.000 berarti 1 cm pada peta mewakili 100.000 cm atau 1 km sebenarnya.'},
 {title:'Statistika: Data Penjelajahan', body:'Rata-rata diperoleh dengan menjumlahkan semua data lalu membaginya dengan banyak data. Median adalah nilai tengah setelah data diurutkan.', example:'Data 4, 5, 5, 6, 10 memiliki rata-rata 6 dan median 5.'}
];
function App(){
 const [name,setName]=useState(''); const [tab,setTab]=useState('Beranda'); const [lesson,setLesson]=useState(0);
 const [answers,setAnswers]=useState({}); const [submitted,setSubmitted]=useState(false);
 const [rating,setRating]=useState([3,3,3]); const [saved,setSaved]=useState(false);
 const quiz=[{q:'Segitiga siku-siku memiliki sisi 3 cm dan 4 cm. Sisi miringnya adalah…',o:['5 cm','6 cm','7 cm','12 cm'],a:0,e:'√(3² + 4²) = √25 = 5 cm.'},
 {q:'Skala peta 1 : 50.000. Jarak 2 cm pada peta sama dengan…',o:['100 m','500 m','1 km','10 km'],a:2,e:'2 × 50.000 cm = 100.000 cm = 1 km.'},
 {q:'Rata-rata dari 4, 6, dan 8 adalah…',o:['5','6','7','8'],a:1,e:'(4 + 6 + 8) ÷ 3 = 6.'}];
 const score=quiz.reduce((s,q,i)=>s+(answers[i]===String(q.a)?1:0),0);
 function saveResult(){localStorage.setItem('mathocean-last-result',JSON.stringify({name,score,total:quiz.length,date:new Date().toISOString()}));setSaved(true);}
 return <div className="app"><header><div className="brand">🌊 MathOcean</div><div className="tag">Belajar matematika, jelajahi samudra</div></header>
 <nav>{['Beranda','Materi','Latihan','Refleksi'].map(t=><button className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>
 <main>{tab==='Beranda'&&<><section className="hero"><div><p className="eyebrow">PETUALANGAN MATEMATIKA KELAS VIII</p><h1>Selamat datang di dunia MathOcean!</h1><p>Temukan matematika melalui misi dan cerita penjelajahan laut.</p><label>Kode/nama siswa</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Masukkan kode siswa"/><button className="primary" onClick={()=>setTab('Materi')}>Mulai belajar →</button></div><div className="bubble">🐬<span>🪸</span>🐠</div></section><div className="cards"><article><b>📘 Materi</b><p>Pelajari konsep dengan contoh kontekstual.</p></article><article><b>🧩 Latihan</b><p>Uji pemahaman melalui soal cerita.</p></article><article><b>🧠 Refleksi</b><p>Catat tingkat usaha mental setelah belajar.</p></article></div></>}
 {tab==='Materi'&&<><h2>Zona pembelajaran</h2><div className="lesson-layout"><aside>{lessons.map((l,i)=><button className={lesson===i?'selected':''} onClick={()=>setLesson(i)}>{i+1}. {l.title}</button>)}</aside><article className="lesson"><span className="eyebrow">MISI {lesson+1} • KELAS VIII</span><h2>{lessons[lesson].title}</h2><p>{lessons[lesson].body}</p><div className="example"><b>Contoh di lautan</b><p>{lessons[lesson].example}</p></div><p>Catatan: pahami informasi pada soal, tentukan strategi, hitung, lalu periksa apakah jawaban masuk akal.</p></article></div></>}
 {tab==='Latihan'&&<><h2>Uji kemampuan penjelajah</h2><p>Jawab tiga pertanyaan berikut, lalu periksa hasilnya.</p>{quiz.map((q,i)=><article className="question"><b>{i+1}. {q.q}</b>{q.o.map((o,j)=><label className="option"><input type="radio" name={'q'+i} checked={answers[i]===String(j)} onChange={()=>{setAnswers({...answers,[i]:String(j)});setSubmitted(false)}}/>{o}</label>)}{submitted&&<p className="feedback">{answers[i]===String(q.a)?'✓ Tepat!':'Belum tepat.'} {q.e}</p>}</article>)}<button className="primary" onClick={()=>setSubmitted(true)}>Periksa jawaban</button>{submitted&&<div className="result">Skor latihan: {score} dari {quiz.length} <button onClick={saveResult}>Simpan hasil di perangkat</button> {saved&&'Tersimpan.'}</div>}</>}
 {tab==='Refleksi'&&<><h2>Refleksi setelah belajar</h2><p>Seberapa besar usaha mental yang kamu rasakan? Pilih angka 1 (sangat rendah) sampai 5 (sangat tinggi). Ini adalah refleksi sederhana, bukan instrumen psikologis tervalidasi.</p>{['Materi terasa sulit dipahami','Informasi/tampilan terasa membingungkan','Saya berusaha menghubungkan konsep dengan pengetahuan sebelumnya'].map((q,i)=><article className="question"><b>{q}</b><div className="scale">{[1,2,3,4,5].map(n=><button className={rating[i]===n?'chosen':''} onClick={()=>setRating(rating.map((v,j)=>j===i?n:v))}>{n}</button>)}</div></article>)}<button className="primary" onClick={()=>{localStorage.setItem('mathocean-reflection',JSON.stringify(rating));alert('Refleksi tersimpan di perangkat ini.')}}>Simpan refleksi</button></>}
 </main><footer>MathOcean • Prototipe media pembelajaran literasi matematis</footer></div>
}
export default App;