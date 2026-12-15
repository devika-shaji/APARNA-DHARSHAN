// EVERYTHING you may want to change later lives in this one file.
export const wedding = {
  showPlaceholders: true, // set to false when you are ready to launch
  couple: { first: 'Aparna', firstInitial: 'T', second: 'Dharshan', secondInitial: 'S' },
  timeZoneOffset: '+05:30', // India
  eyebrow: 'Together with our families',
  welcomeLine: 'We joyfully invite you to celebrate our wedding',
  ceremony: {
    title: 'Wedding Ceremony', date: '2027-01-31', start: '11:00', end: '11:30', auspicious: 'Muhurtham',
    venue: 'Dinesh Auditorium', town: 'Opp. Capitol Mall, Kannur, Kerala',
    map: 'https://maps.app.goo.gl/JE94mpuYZV7c3iMT6?g_st=ipc',
    malayalamDate: 'Malayalam date: 1202 Makaram 17',
  },
  reception: {
    title: 'Pre-Wedding Reception', date: '2027-01-30', start: '17:00', end: '21:00', auspicious: '',
    malayalamDate: '',
    venue: 'Kunhuvalappil House', town: 'Kizhuthally, Thazhe Chovva P.O, Kannur',
    map: 'https://maps.app.goo.gl/o9Md5nmYATWimudT7?g_st=ipc',
  },
  families: {
    title: 'Our Families',
    text: 'With the blessings of our elders and the love of our families, we begin a new chapter together. It would mean the world to us if you could be there to bless us.',
    bride: { parents: 'Mr. Rameshan T & Mrs. Jija Mol M', address: 'Kunhuvalappil House, Kizhuthally, Thazhe Chovva P.O, Kannur', phone: '9846246071',
      note: 'Grand-daughter of (late) T Chamulu & T Ammukutty and (late) M Jayan & M Sarojini' },
    groom: { parents: 'Mr. Suresh Babu C & Mrs. Meenakshi S', address: 'Chettikand House, P.O Kolassery, Thalassery' },
    sharing: { label: 'Sharing the happiness', names: 'Adarsh T & Adithyan T' },
  },
  // Film: add clips here (put files in public/videos/). Empty list = film section is skipped. No autoplay.
  film: { eyebrow: 'Our story', title: 'A little film for you', videos: [{ src: 'videos/v1.mp4', poster: 'videos/v1.jpg', ratio: 4 / 3 }] as { src: string; poster: string; ratio: number }[] },
  countdown: { eyebrow: 'Every moment brings us closer...', title: 'Until we say I do' },
  rsvp: { minSeconds: 2.5, maxGuests: 20 },
  closing: { message: 'Thank you for being part of our story. We cannot wait to celebrate with you.', photo: 'photos/closing.jpg' },
  photos: { heroColor: 'photos/hero-color.jpg', heroBw: 'photos/hero-bw.jpg' },
  gallery: { title: 'Our Little Moments, Our Forever Memories', images: ['photos/g12.jpg', 'photos/g13.jpg', 'photos/g14.jpg', 'photos/g15.jpg', 'photos/g16.jpg', 'photos/g01.jpg', 'photos/g02.jpg', 'photos/g03.jpg', 'photos/g04.jpg', 'photos/g05.jpg', 'photos/g06.jpg', 'photos/g07.jpg', 'photos/g08.jpg', 'photos/g09.jpg', 'photos/g10.jpg', 'photos/g11.jpg'] as string[] },
  // Background music: put your own audio file in public/music/ and set src, e.g. 'music/song.mp3'. Empty = no music button.
  music: { src: 'music/song.mp3' as string, youtube: '' as string, startSeconds: 0 }, // youtube = the song's video id (the part after v= in its link); src is the fallback file
  petals: true,
  sectionOrder: ['welcome', 'invitation', 'families', 'film', 'rsvp', 'closing', 'moments'] as string[],
}
export type EventInfo = typeof wedding.ceremony

// ---- Words shown on buttons and forms, in both languages ----
export const ui = {
  en: { openMap: 'Open in Google Maps', scan: 'Scan for map', brideFam: 'Bride’s family', groomFam: 'Groom’s family', mob: 'Mob',
    yourName: 'Your name', fullName: 'Full name', continue: 'Continue', back: 'Back', willJoin: 'Will you join us?',
    choices: ['Joyfully Accepts', 'Not Sure Yet', 'Sending Love From Afar'], howMany: 'How many guests?', fewer: 'Fewer guests', more: 'More guests',
    cbCeremony: 'Wedding ceremony', cbReception: 'Pre-wedding reception', msgOpt: 'A message for us (optional)', sending: 'Sending...', send: 'Send reply',
    thankYou: 'Thank you,', reached: 'Your reply has reached us.', changeIt: 'Need to change your answer? Save this private link:', copy: 'Copy link',
    days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
    previewOnly: 'Preview only: the RSVP is not connected yet, so nothing was sent or saved.', tooFast: 'That was very quick. Please try again.', failed: 'Sorry, we could not save your reply. Please try again.',
    addCal: 'Save to Calendar', shareWa: 'Share on WhatsApp', blessTitle: 'Send Your Blessings', blessSub: 'Leave a wish for us', blessMsg: 'Your wishes', blessSend: 'Send blessings', blessThanks: 'Thank you! Your wishes have reached us.',
    waText: (a: { title: string; names: string; date: string; time: string; place: string; map: string; site: string }) => `You are warmly invited to the ${a.title} of ${a.names}.\n${a.date}, ${a.time}\n${a.place}\nMap: ${a.map}\n${a.site}`,
    playVideo: 'Play video', clip: 'Clip',
    prev: 'Previous', next: 'Next', download: 'Download', close: 'Close', play: 'Play music', pause: 'Pause music' },
  ml: { openMap: 'ഗൂഗിൾ മാപ്സിൽ തുറക്കുക', scan: 'മാപ്പിനായി സ്കാൻ ചെയ്യുക', brideFam: 'വധുവിന്റെ കുടുംബം', groomFam: 'വരന്റെ കുടുംബം', mob: 'ഫോൺ',
    yourName: 'നിങ്ങളുടെ പേര്', fullName: 'പൂർണ്ണമായ പേര്', continue: 'തുടരുക', back: 'പിന്നോട്ട്', willJoin: 'നിങ്ങൾ ഞങ്ങളോടൊപ്പം ചേരുമോ?',
    choices: ['സന്തോഷത്തോടെ വരുന്നു', 'ഉറപ്പില്ല', 'ദൂരെ നിന്ന് സ്നേഹം അയക്കുന്നു'], howMany: 'എത്ര അതിഥികൾ?', fewer: 'അതിഥികൾ കുറയ്ക്കുക', more: 'അതിഥികൾ കൂട്ടുക',
    cbCeremony: 'വിവാഹ ചടങ്ങ്', cbReception: 'പ്രീ-വെഡ്ഡിംഗ് റിസപ്ഷൻ', msgOpt: 'ഞങ്ങൾക്കായി ഒരു സന്ദേശം (ഓപ്ഷണൽ)', sending: 'അയയ്ക്കുന്നു...', send: 'മറുപടി അയയ്ക്കുക',
    thankYou: 'നന്ദി,', reached: 'നിങ്ങളുടെ മറുപടി ഞങ്ങൾക്ക് ലഭിച്ചു.', changeIt: 'മറുപടി മാറ്റണോ? ഈ സ്വകാര്യ ലിങ്ക് സൂക്ഷിക്കുക:', copy: 'ലിങ്ക് പകർത്തുക',
    days: 'ദിവസം', hours: 'മണിക്കൂർ', minutes: 'മിനിറ്റ്', seconds: 'സെക്കൻഡ്',
    previewOnly: 'പ്രിവ്യൂ മാത്രം: RSVP ഇതുവരെ ബന്ധിപ്പിച്ചിട്ടില്ല, അതിനാൽ ഒന്നും അയച്ചിട്ടില്ല, സേവ് ചെയ്തിട്ടുമില്ല.', tooFast: 'വളരെ വേഗത്തിലായി. ദയവായി വീണ്ടും ശ്രമിക്കുക.', failed: 'ക്ഷമിക്കണം, നിങ്ങളുടെ മറുപടി സേവ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.',
    addCal: 'കലണ്ടറിൽ ചേർക്കുക', shareWa: 'വാട്സാപ്പിൽ പങ്കിടുക', blessTitle: 'ആശംസകൾ അറിയിക്കുക', blessSub: 'ഞങ്ങൾക്കായി ഒരു ആശംസ എഴുതൂ', blessMsg: 'നിങ്ങളുടെ ആശംസകൾ', blessSend: 'ആശംസ അയയ്ക്കുക', blessThanks: 'നന്ദി! നിങ്ങളുടെ ആശംസ ഞങ്ങൾക്ക് ലഭിച്ചു.',
    waText: (a: { title: string; names: string; date: string; time: string; place: string; map: string; site: string }) => `${a.names} എന്നിവരുടെ ${a.title}ലേക്ക് നിങ്ങളെ സ്നേഹപൂർവം ക്ഷണിക്കുന്നു.\n${a.date}, ${a.time}\n${a.place}\nമാപ്പ്: ${a.map}\n${a.site}`,
    playVideo: 'വീഡിയോ കാണുക', clip: 'ക്ലിപ്പ്',
    prev: 'മുമ്പത്തേത്', next: 'അടുത്തത്', download: 'ഡൗൺലോഡ്', close: 'അടയ്ക്കുക', play: 'സംഗീതം ആരംഭിക്കുക', pause: 'സംഗീതം നിർത്തുക' },
}
// ---- Malayalam versions of the texts above (anything not listed here stays the same as English) ----
export const ml = {
  eyebrow: 'ഞങ്ങളുടെ കുടുംബങ്ങളോടൊപ്പം', welcomeLine: 'ഞങ്ങളുടെ വിവാഹത്തിൽ പങ്കുചേരാൻ സന്തോഷത്തോടെ ക്ഷണിക്കുന്നു',
  couple: { first: 'അപർണ', firstInitial: 'ടി', second: 'ധർശൻ', secondInitial: 'എസ്' },
  ceremony: { title: 'വിവാഹ ചടങ്ങ്', auspicious: 'മുഹൂർത്തം', malayalamDate: 'കൊല്ലവർഷം 1202 മകരം 17', venue: 'ദിനേഷ് ഓഡിറ്റോറിയം', town: 'ക്യാപിറ്റോൾ മാളിന് എതിർവശം, കണ്ണൂർ, കേരളം' },
  reception: { title: 'പ്രീ-വെഡ്ഡിംഗ് റിസപ്ഷൻ', venue: 'കുഞ്ഞുവലപ്പിൽ ഹൗസ്', town: 'കിഴുത്തള്ളി, താഴെ ചൊവ്വ പി.ഒ, കണ്ണൂർ' },
  families: { title: 'നമ്മുടെ കുടുംബങ്ങൾ',
    text: 'മുതിർന്നവരുടെ അനുഗ്രഹത്തോടും കുടുംബങ്ങളുടെ സ്നേഹത്തോടും കൂടി ഞങ്ങൾ ഒരു പുതിയ ജീവിതം ആരംഭിക്കുന്നു. നിങ്ങൾ വന്ന് ഞങ്ങളെ അനുഗ്രഹിച്ചാൽ അത് ഞങ്ങൾക്ക് ഏറെ സന്തോഷം നൽകും.',
    bride: { parents: 'ശ്രീ. രമേശൻ ടി & ശ്രീമതി. ജിജ മോൾ എം', address: 'കുഞ്ഞുവലപ്പിൽ ഹൗസ്, കിഴുത്തള്ളി, താഴെ ചൊവ്വ പി.ഒ, കണ്ണൂർ',
      note: '(പരേതരായ) ടി. ചാമുളു, ടി. അമ്മുക്കുട്ടി, (പരേതരായ) എം. ജയൻ, എം. സരോജിനി എന്നിവരുടെ പേരക്കുട്ടി' },
    groom: { parents: 'ശ്രീ. സുരേഷ് ബാബു സി & ശ്രീമതി. മീനാക്ഷി എസ്', address: 'ചെട്ടികണ്ടി ഹൗസ്, പി.ഒ കൊളശ്ശേരി, തലശ്ശേരി' },
    sharing: { label: 'സന്തോഷം പങ്കിടുന്നത്', names: 'ആദർശ് ടി & ആദിത്യൻ ടി' } },
  film: { eyebrow: 'ഞങ്ങളുടെ കഥ', title: 'നിങ്ങൾക്കായി ഒരു കൊച്ചു ചിത്രം' },
  countdown: { eyebrow: 'ഓരോ നിമിഷവും ഞങ്ങളെ അടുപ്പിക്കുന്നു...', title: 'ഞങ്ങൾ സമ്മതം പറയുന്നതുവരെ' },
  closing: { message: 'ഞങ്ങളുടെ കഥയുടെ ഭാഗമായതിന് നന്ദി. നിങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ ഞങ്ങൾ കാത്തിരിക്കുന്നു.' },
  gallery: { title: 'ഞങ്ങളുടെ ചെറിയ നിമിഷങ്ങൾ, എന്നെന്നും ഓർമ്മകൾ' },
}
