import HijriDate from 'hijri-date';

export function gregorianToHijri(gregorianDate: Date): string {
  try {
    const hijri = new HijriDate(gregorianDate);
    const day = hijri.getDate();
    const month = hijri.getMonth() + 1;
    const year = hijri.getFullYear();

    const monthNames = [
      'Muharram', 'Safar', 'Rabi\' al-Awwal', 'Rabi\' al-Thani',
      'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban',
      'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
    ];

    return `${day} ${monthNames[month - 1]} ${year}`;
  } catch (error) {
    return '';
  }
}

export function formatHijriShort(gregorianDate: Date): string {
  try {
    const hijri = new HijriDate(gregorianDate);
    const day = hijri.getDate();
    const month = hijri.getMonth() + 1;
    const year = hijri.getFullYear();

    return `${day}/${month}/${year}`;
  } catch (error) {
    return '';
  }
}
