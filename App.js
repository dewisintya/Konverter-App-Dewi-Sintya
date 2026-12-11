import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Pusatkan seluruh tema visual agar mudah disesuaikan.
const TEMA = {
  warna: {
    latar: '#FAF6F0',
    kartu: '#FFFDF9',
    border: '#D6B89C',
    caramel: '#B0845C',
    espresso: '#382315',
    terracotta: '#B85042',
    teksLembut: '#7A654F',
    putih: '#FFFFFF',
  },
  font: {
    serif: 'Georgia',
    serifAlternatif: 'Times New Roman',
    sans: 'System',
  },
  ukuran: {
    judul: 32,
    hasil: 40,
    input: 22,
    label: 14,
    chip: 13,
  },
};

// Menambah konversi baru cukup dengan menambahkan satu entri berikut.
const KONVERSI = [
  { id: 'jam-menit', label: 'Jam ke Menit', satuanAsal: 'Jam', satuanHasil: 'Menit', faktor: 60 },
  { id: 'meter-kaki', label: 'Meter ke Kaki', satuanAsal: 'Meter', satuanHasil: 'Kaki', faktor: 3.28084 },
  { id: 'liter-galon', label: 'Liter ke Galon', satuanAsal: 'Liter', satuanHasil: 'Galon', faktor: 0.264172 },
];

export default function App() {
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [dibalik, setDibalik] = useState(false);

  const satuanAsal = dibalik ? pilihan.satuanHasil : pilihan.satuanAsal;
  const satuanHasil = dibalik ? pilihan.satuanAsal : pilihan.satuanHasil;
  const faktorAktif = dibalik ? 1 / pilihan.faktor : pilihan.faktor;

  // Validasi teks agar hanya format angka desimal yang diterima.
  const polaAngka = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;
  const kosong = angka.trim() === '';
  const inputTidakValid = !kosong && !polaAngka.test(angka.trim());
  const angkaValid = !kosong && polaAngka.test(angka.trim());
  const nilai = angkaValid ? parseFloat(angka.trim().replace(',', '.')) : NaN;
  const hasilMentah = angkaValid ? nilai * faktorAktif : NaN;

  const formatAngka = (nilaiAngka) => {
    if (!Number.isFinite(nilaiAngka)) return '-';
    if (Math.abs(nilaiAngka) >= 1000000) {
      return nilaiAngka.toExponential(4).replace('+', '');
    }
    return nilaiAngka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 6,
    });
  };

  const pilihKonversi = (item) => {
    setPilihan(item);
    setDibalik(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Unit Atelier</Text>
          <Text style={styles.judul}>Konverter Satuan</Text>
          <View style={styles.hiasan} />
        </View>

        <View style={styles.kartuUtama}>
          <Text style={styles.labelBagian}>PILIH KONVERSI</Text>

          <View style={styles.kumpulanChip}>
            {KONVERSI.map((item) => {
              const aktif = pilihan.id === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.75}
                  onPress={() => pilihKonversi(item)}
                  style={[styles.chip, aktif && styles.chipAktif]}
                >
                  <Text style={[styles.teksChip, aktif && styles.teksChipAktif]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.barisSatuan}>
            <View style={styles.badanSatuan}>
              <Text style={styles.labelSatuan}>DARI</Text>
              <Text style={styles.namaSatuan}>{satuanAsal}</Text>
            </View>

            <Text style={styles.panah}>→</Text>

            <View style={[styles.badanSatuan, styles.badanSatuanKanan]}>
              <Text style={styles.labelSatuan}>KE</Text>
              <Text style={styles.namaSatuan}>{satuanHasil}</Text>
            </View>
          </View>

          <Text style={styles.labelInput}>Masukkan nilai</Text>
          <View style={[styles.kotakInput, inputTidakValid && styles.kotakInputError]}>
            <TextInput
              style={styles.input}
              value={angka}
              onChangeText={setAngka}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor="#C9BBAA"
              selectionColor={TEMA.warna.caramel}
            />
            <Text style={styles.satuanInput}>{satuanAsal}</Text>
          </View>

          {inputTidakValid ? (
            <Text style={styles.pesanError}>Mohon masukkan angka yang valid, misalnya 10 atau 2,5.</Text>
          ) : (
            <Text style={styles.spasiPesan} />
          )}

          <TouchableOpacity
            activeOpacity={0.82}
            onPress={() => setDibalik((arahSaatIni) => !arahSaatIni)}
            style={styles.tombolTukar}
          >
            <Text style={styles.ikonTukar}>⇄</Text>
            <Text style={styles.teksTukar}>Tukar arah</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.kotakHasil}>
          <View style={styles.ornamenAtas} />
          <Text style={styles.labelHasil}>HASIL KONVERSI</Text>
          <Text style={styles.hasil} numberOfLines={1} adjustsFontSizeToFit>
            {formatAngka(hasilMentah)}
          </Text>
          <Text style={styles.satuanHasil}>{satuanHasil}</Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setAngka('')}
            style={styles.tombolHapus}
          >
            <Text style={styles.teksHapus}>Hapus nilai</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TEMA.warna.latar,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  eyebrow: {
    color: TEMA.warna.caramel,
    fontFamily: TEMA.font.sans,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  judul: {
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.serif,
    fontSize: TEMA.ukuran.judul,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 6,
  },
  hiasan: {
    width: 42,
    height: 2,
    borderRadius: 2,
    backgroundColor: TEMA.warna.caramel,
    marginTop: 10,
  },
  kartuUtama: {
    backgroundColor: TEMA.warna.kartu,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: TEMA.warna.border,
    padding: 20,
    shadowColor: TEMA.warna.espresso,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5,
  },
  labelBagian: {
    color: TEMA.warna.teksLembut,
    fontFamily: TEMA.font.sans,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 12,
  },
  kumpulanChip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    minHeight: 38,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: TEMA.warna.border,
    backgroundColor: TEMA.warna.putih,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  chipAktif: {
    backgroundColor: TEMA.warna.espresso,
    borderColor: TEMA.warna.espresso,
  },
  teksChip: {
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.sans,
    fontSize: TEMA.ukuran.chip,
    fontWeight: '600',
  },
  teksChipAktif: {
    color: TEMA.warna.putih,
  },
  barisSatuan: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 18,
  },
  badanSatuan: {
    flex: 1,
  },
  badanSatuanKanan: {
    alignItems: 'flex-end',
  },
  labelSatuan: {
    color: TEMA.warna.teksLembut,
    fontFamily: TEMA.font.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  namaSatuan: {
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.serif,
    fontSize: 19,
    fontWeight: '700',
    marginTop: 3,
  },
  panah: {
    color: TEMA.warna.caramel,
    fontSize: 22,
    marginHorizontal: 10,
  },
  labelInput: {
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.sans,
    fontSize: TEMA.ukuran.label,
    fontWeight: '600',
    marginBottom: 8,
  },
  kotakInput: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TEMA.warna.putih,
    borderWidth: 1,
    borderColor: TEMA.warna.border,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  kotakInputError: {
    borderColor: TEMA.warna.terracotta,
  },
  input: {
    flex: 1,
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.serif,
    fontSize: TEMA.ukuran.input,
    fontWeight: '700',
  },
  satuanInput: {
    color: TEMA.warna.teksLembut,
    fontFamily: TEMA.font.sans,
    fontSize: 13,
    fontWeight: '700',
  },
  pesanError: {
    color: TEMA.warna.terracotta,
    fontFamily: TEMA.font.sans,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },
  spasiPesan: {
    height: 25,
  },
  tombolTukar: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: '#F1E5D7',
    borderWidth: 1,
    borderColor: TEMA.warna.border,
  },
  ikonTukar: {
    color: TEMA.warna.espresso,
    fontSize: 21,
    marginRight: 9,
  },
  teksTukar: {
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  kotakHasil: {
    minHeight: 178,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TEMA.warna.kartu,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: TEMA.warna.border,
    marginTop: 18,
    paddingVertical: 22,
    paddingHorizontal: 16,
    shadowColor: TEMA.warna.espresso,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 4,
  },
  ornamenAtas: {
    position: 'absolute',
    top: 12,
    width: 28,
    height: 2,
    backgroundColor: TEMA.warna.border,
  },
  labelHasil: {
    color: TEMA.warna.teksLembut,
    fontFamily: TEMA.font.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  hasil: {
    width: '100%',
    color: TEMA.warna.espresso,
    fontFamily: TEMA.font.serif,
    fontSize: TEMA.ukuran.hasil,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginTop: 4,
  },
  satuanHasil: {
    color: TEMA.warna.caramel,
    fontFamily: TEMA.font.serifAlternatif,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  tombolHapus: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  teksHapus: {
    color: TEMA.warna.terracotta,
    fontFamily: TEMA.font.sans,
    fontSize: 12,
    fontWeight: '600',
  },
});
