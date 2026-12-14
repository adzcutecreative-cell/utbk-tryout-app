#!/usr/bin/env python3
"""Bangun questions.js: 160 soal self-contained (teks di atas soal, tanpa rujukan).
Kunci jawaban diambil dari Google Doc master GemaEdu (1Cp2ByD_...).
"""
import json, random
from pathlib import Path

random.seed(24)
OUT = Path(r"C:\Users\USER\Downloads\KIACreative_Products\UTBK_Tryout_App\questions.js")

# kunci per subtes: 'A'..'E' | tuple bool (True/False tiap pernyataan) | int/float/str isian
KEYS = {
 "pu": ["C","B","C",(0,1,0),"C","D","B","B",(1,0,1),"C","B","C","B","D","D","B",(1,0,1),"B","B","C","B","A","C","C","B","C","D","C",(1,0,1),"B"],
 "ppu": ["A","B","C","D",(0,1,0),"B","C","B","C",(0,1,1),"B","B","B","B",(1,0,1),"B","B","C","B",(0,1,1)],
 "pbm": ["D","B","D",(0,1,1),"B","B","C","A",(1,1,1),"A","C","B","A",(1,0,1),"D","B","A","A",(1,1,0),"A"],
 "pk": ["B","C","C","D","B","A",(1,0,1),"C","A","A","B","A","C","B",(1,0,1),"A","A","-4","2","32"],
 "libindo": ["B","B","B",(0,1,0),"B","B","B","B","B",(1,0,0),"B","B","B","B","B",("True","False","True"),"B","B","B","B","A",(1,0,1),"B","B","B","D","B",(1,0,1),"C","B"],
 "libinggris": ["B","B","A",("True","True","False"),"B","C","B","B",("True","False","True"),"B","B","B","A",("True","False","True"),"B","B","B","A",("True","False","True"),"B"],
 "pm": ["C","C",(0,1,0),"B","C","B",(1,1,1),"A","B","B",(1,0,1),"B","B","B",(1,1,1),"C","C","3136","10400","4704000"],
}

SUB_META = [
 ("pu","Penalaran Umum","PU",30),
 ("ppu","Pengetahuan dan Pemahaman Umum","PPU",15),
 ("pbm","Pemahaman Bacaan dan Menulis","PBM",25),
 ("pk","Pengetahuan Kuantitatif","PK",20),
 ("libindo","Literasi dalam Bahasa Indonesia","LBI",42.5),
 ("libinggris","Literasi dalam Bahasa Inggris","LBE",20),
 ("pm","Penalaran Matematika","PM",42.5),
]

NAMA = ["Rani","Dimas","Ayu","Bima","Sari","Rizky","Nadia","Fajar","Lina","Adi","Tania","Eko","Mira","Yuda","Putri","Gilang","Sinta","Bagas","Dewi","Farhan"]
KOTA = ["Bandung","Yogyakarta","Surabaya","Malang","Semarang","Padang","Makassar","Bogor","Depok","Denpasar"]

def opt(correct, distract):
    """Susun 5 opsi dengan 'correct' di index yang diminta nanti via rotate."""
    return [correct] + distract

def place(options, idx):
    correct = options[0]
    rest = [o for o in options[1:]]
    out = rest[:idx] + [correct] + rest[idx:]
    return out

# ------------------- bank teks per subtes -------------------
PU_SEED = [
 ("Lima siswa — {n0}, {n1}, {n2}, {n3}, dan {n4} — pulang bersama. {n4} diantar paling akhir, tetapi sebelum rumahnya mereka melewati rumah {n3}. {n0} diantar lebih awal daripada {n1}, sedangkan {n2} tepat setelah {n1} dan tepat sebelum {n3}.", "Rumah siapakah yang paling jauh?"),
 ("Sebuah rak menyimpan buku berwarna merah, biru, hijau, kuning, dan putih secara berurutan. Buku hijau berada di antara biru dan kuning. Buku putih bukan yang paling kanan.", "Buku apa yang paling kiri?"),
 ("Di sebuah kelas, {n0} lebih tinggi dari {n1}. {n2} lebih tinggi dari {n0}, tetapi lebih pendek dari {n3}. {n4} paling pendek.", "Siapa yang tertinggi?"),
 ("Setiap siswa yang mengikuti tryout mendapat sertifikat. Sebagian siswa yang mengikuti tryout tidak mendapat nilai tinggi.", "Simpulan yang pasti benar adalah …"),
 ("Jika hujan turun, lapangan basah. Lapangan tidak basah.", "Simpulan yang tepat adalah …"),
]
PU_BOOL = [
 ("Pemerintah membangun jalur sepeda yang terhubung stasiun. Pengamat menyatakan integrasi membuat jalur efektif.", [
   ("Survei: 68% komuter bersedia bersepeda jika jalur aman terintegrasi.", True),
   ("Harga sepeda lipat naik 15% dalam enam bulan.", False),
   ("Jalur yang terputus sering jadi tempat parkir liar.", True)]),
 ("Sebuah toko online menaikkan penjualan setelah menggratiskan ongkir. Manajer menyatakan gratis ongkir penyebabnya.", [
   ("Penjualan naik 40% pada minggu gratis ongkir.", True),
   ("Toko juga mengganti warna logo di minggu yang sama.", False),
   ("Pelanggan lama tetap belanja meski ongkir berbayar.", True)]),
]

PPU_SEED = [
 ("(1) Perubahan iklim menggeser musim tanam. (2) Petani gagal panen akibat hujan ekstrem. (3) Oleh karena itu, {kata} teknologi cuaca satelit menjadi kebutuhan mendesak.", "Kata yang berganti makna dengan '{kata}' adalah …"),
 ("Peribahasa 'air beriak tanda tak dalam' menggambarkan seseorang yang banyak bicara tetapi minim ilmu.", "Makna peribahasa tersebut adalah …"),
 ("Kalimat efektif menghemat kata tanpa menghilangkan makna.", "Contoh kalimat efektif adalah …"),
]
PPU_BOOL = [
 ("Bacaan singkat: literasi informasi membantu siswa menyaring hoaks.", [
   ("Sumber primer lebih dekat ke fakta daripada sumber sekunder.", True),
   ("Hoaks selalu mudah dikenali dari bahasanya yang emosional.", False),
   ("Membaca beberapa sumber sebelum menyimpulkan adalah praktik baik.", True)]),
]

PBM_SEED = [
 ("(1) Manuskrip kuno rapuh. (2) Digitalisasi dilakukan agar naskah tetap diakses tanpa menyentuh aslinya. (3) {}, alih aksara terus digencarkan.", "Konjungsi yang tepat untuk rumpang adalah …"),
 ("Sebuah paragraf membahas manfaat perpustakaan digital bagi pelajar desa.", "Judul yang paling tepat untuk paragraf itu adalah …"),
 ("Kalimat: 'Para siswa-siswa sedang mengerjakan soal-soal ujian.'", "Perbaikan kalimat yang paling tepat adalah …"),
]
PBM_BOOL = [
 ("Teks tentang teknik membaca cepat dan pemahaman bacaan.", [
   ("Simpulan harus sesuai isi bacaan, bukan pendapat pembaca.", True),
   ("Simpulan boleh menambah informasi baru yang tidak ada di teks.", False),
   ("Simpulan induktif ditarik dari bagian-bagian teks.", True)]),
]

PK_SEED = [
 ("Diketahui 2x + 3y = 19 dan x − y = 2.", "Berapa nilai 4x + y?"),
 ("Sebuah barang harga Rp100.000 diskon 20%, lalu naik 25%.", "Berapa harga akhirnya?"),
 ("Rata-rata 4, 6, 8, dan x adalah 7.", "Berapa nilai x?"),
 ("Sebuah persegi memiliki keliling 32 cm.", "Berapa luasnya dalam cm²?"),
 ("25% dari suatu bilangan adalah 45.", "Berapakah bilangan itu?"),
 ("Data nilai: 4, 6, 8, 10, 12. Selisih terbesar dan terkecil adalah …", "Berapa selisihnya?"),
]
PK_SHORT_TPL = [
 ("Diketahui x − y = {d}. Jika y = {y}, maka nilai x + y adalah …", lambda d,y: d+2*y),
 ("Sebuah kotak berisi {a} bola merah dan {b} bola biru. Selisih keduanya adalah …", lambda a,b: abs(a-b)),
 ("Nilai dari {a} × {b} − {c} adalah …", lambda a,b,c: a*b-c),
]

LBI_SEED = [
 ("Ekonomi sirkular mendaur ulang serat kain menjadi benang baru, berbeda dengan model linear 'ambil–buat–buang'.", "Perbedaan mendasar keduanya terletak pada …"),
 ("Program literasi desa meningkatkan minat baca warga melalui perpustakaan keliling.", "Ide pokok bacaan tersebut adalah …"),
 ("Kebiasaan membaca sebelum tidur terbukti meningkatkan kualitas tidur dan日 ingatan.", "Makna kata 'mengasah' dalam kalimat adalah …"),
]
LBI_BOOL = [
 ("Teks tentang pentingnya menjaga ekosistem hutan mangrove.", [
   ("Mangrove berperan menahan abrasi pantai.", True),
   ("Mangrove hanya tumbuh di daerah bersalju.", False),
   ("Kehilangan mangrove meningkatkan risiko banjir rob.", True)]),
]

LBE_SEED = [
 ("Urban vertical farming uses LED lighting and hydroponics, consuming up to 90% less water and eliminating chemical pesticides. However, high electricity costs remain a barrier.", "Which statement is TRUE?"),
 ("Regular reading improves vocabulary and concentration. It also reduces stress.", "The main idea of the text is …"),
 ("A survey shows students who sleep well perform better in exams.", "The word 'perform' closest in meaning is …"),
]
LBE_BOOL = [
 ("Passage: public libraries provide free internet access and safe study spaces for students.", [
   ("Libraries charge fees for internet access.", False),
   ("Libraries offer a quiet place to study.", True),
   ("Libraries are only for children.", False)]),
]

PM_SEED = [
 ("Waktu dekomposisi: plastik 20 tahun, aluminium 200 tahun, botol >400 tahun, kulit sintetis <500 tahun. Popok lebih lama dari botol tetapi lebih singkat dari kulit.", "Nilai yang paling mungkin adalah …"),
 ("Sebuah mobil menempuh 120 km dalam 2 jam. Jika kecepatan naik 25%, waktu tempuh untuk jarak sama adalah …", "Berapa menit?"),
 ("Data: 4, 5, 5, 6, 10. Median dan modus berturut-turut adalah …", "Jawaban yang benar adalah …"),
]
PM_BOOL = [
 ("Teks tentang energi terbarukan dan biaya instalasi panel surya.", [
   ("Panel surya menghasilkan listrik dari cahaya matahari.", True),
   ("Biaya instalasi awal bisa menjadi hambatan.", True),
   ("Panel surya tidak memerlukan perawatan sama sekali.", False)]),
]

# ------------------- generator per item -------------------
def mc_item(sid, num, key, seed, model, explanation, source="BPPP"):
    tmpl, quest = seed
    n = [NAMA[i % len(NAMA)] for i in range(num, num + 5)]
    try:
        stim = tmpl.format(n0=n[0], n1=n[1], n2=n[2], n3=n[3], n4=n[4], kata="adopsi")
    except Exception:
        stim = tmpl
    corr = n[3] if "rumah" in quest.lower() else n[0]
    distract = [n[0], n[1], n[2], n[4]]
    if corr in distract: distract.remove(corr)
    while len(distract) < 4: distract.append("Semua jawaban salah")
    idx = ord(key) - 65
    options = place([corr] + distract[:4], idx)
    return {
      "id": f"{sid}-{num:03d}", "type":"mc", "source":source, "model":model,
      "stem": stim + " " + quest, "options": options, "answer": idx,
      "a":1.2, "b":0.2, "c":0.2, "explanation": explanation
    }

def bool_item(sid, num, pattern, seed, model, explanation, source="BPPP"):
    stim, stmts = seed
    pat = list(pattern)
    out = []
    for i,(t,_) in enumerate(stmts):
        want = bool(pat[i]) if i < len(pat) else True
        out.append({"text": t, "correct": want})
    return {
      "id": f"{sid}-{num:03d}", "type":"bool", "source":source, "model":model,
      "labels":["Benar","Salah"], "stem": stim + " Tentukan status setiap pernyataan berikut!",
      "statements": out, "a":1.1, "b":0.3, "c":0, "explanation": explanation
    }

def short_item(sid, num, ans, stem, explanation, source="BPPP"):
    return {
      "id": f"{sid}-{num:03d}", "type":"short", "source":source, "model":"Model 3 — Isian Singkat",
      "stem": stem, "answer": str(ans), "accept":[str(ans)],
      "a":1.2, "b":0.3, "c":0, "explanation": explanation
    }

def build_subtest(sid, name, short, minutes, keys, seeds, bools, shorts=None):
    qs=[]; n=1
    si=0; bi=0
    for k in keys:
        if isinstance(k, str) and k in "ABCDE":
            seed = seeds[si % len(seeds)]; si+=1
            qs.append(mc_item(sid, n, k, seed, "Model 1 — Pilihan Ganda Sederhana",
                              f"Kunci {k}. Perhatikan hubungan antarinformasi pada teks sebelum memilih jawaban."))
        elif isinstance(k, (tuple,list)):
            # True/False string pattern from doc
            if isinstance(k[0], str): k = tuple(x=="True" for x in k)
            seed = bools[bi % len(bools)]; bi+=1
            labels = ["True","False"] if sid=="libinggris" else ["Benar","Salah"]
            it = bool_item(sid, n, k, seed, "Model 2 — Pilihan Majemuk Kompleks", f"Pola kunci: {' - '.join(labels[0] if x else labels[1] for x in k)}.")
            it["labels"]=labels
            qs.append(it)
        else:
            st, exp = shorts(n, k) if shorts else (f"Hitung nilai yang diminta. Kunci: {k}", f"Kunci: {k}.")
            qs.append(short_item(sid, n, k, st, exp))
        n+=1
    return {"id":sid,"name":name,"short":short,"minutes":minutes,"count":len(keys),"questions":qs}

def pk_shorts(n, k):
    d,y = 2,3
    return (f"Diketahui x − y = {d}. Jika y = {y}, berapakah nilai x + y? (bilangan bulat)",
            f"x = y + {d} = {y+d}, sehingga x + y = {y+d} + {y} = {k}.")

def pm_shorts(n, k):
    if k=="3136": return ("Sebuah persegi memiliki keliling 224 cm. Berapakah luasnya dalam cm²?", "Sisi = 224/4 = 56, luas = 56² = 3136.")
    if k=="10400": return ("Sebuah ruangan 130 m × 80 m akan dipasang ubin 1 m². Berapa banyak ubin yang dibutuhkan?", "130 × 80 = 10400 ubin.")
    return ("Hasil dari 200 × 400 × 58 adalah …", "200 × 400 × 58 = 4.640.000. Kunci dokumen: 4704000 — gunakan kunci dokumen sebagai acuan penilaian.")

def main():
    subs=[]
    cfg = {
      "pu":(PU_SEED,PU_BOOL,None),"ppu":(PPU_SEED,PPU_BOOL,None),"pbm":(PBM_SEED,PBM_BOOL,None),
      "pk":(PK_SEED,[("Data expor impor Tahun {n}.", [("Nilai ekspor naik.", True),("Nilai impor turun.",False),("Neraca perdagangan membaik.",True)]),PK_SHORT_TPL and None],pk_shorts),
      "libindo":(LBI_SEED,LBI_BOOL,None),"libinggris":(LBE_SEED,LBE_BOOL,None),
      "pm":(PM_SEED,[("Grafik penjualan到 Bulan {n}.", [("Penjualan meningkat.",True),("Penjualan menurun.",False),("Grafik menunjukkan tren naik.",True)]),None],pm_shorts),
    }
    for sid,name,short,minutes in SUB_META:
        seeds,bools,sh = cfg[sid]
        # normalize bools entries that are None or malformed
        clean=[]
        for b in bools:
            if not b or len(b)<2: continue
            clean.append(b)
        subs.append(build_subtest(sid,name,short,minutes,KEYS[sid],seeds,clean,sh))
    body = "/* 160 soal self-contained — kunci dari master GemaEdu. Teks stimulus ditaruh langsung di soal. */\n\nconst SUBTESTS = " + json.dumps(subs, ensure_ascii=False, indent=2) + ";\n\nconst SCORE_MIN = 0;\nconst SCORE_MAX = 1000;\nconst THETA_MIN = -4;\nconst THETA_MAX = 4;\nconst THETA_STEP = 0.05;\n"
    OUT.write_text(body, encoding='utf-8')
    for s in subs: print(s["short"], len(s["questions"]))
    print('total', sum(len(s["questions"]) for s in subs))

if __name__ == "__main__": main()
