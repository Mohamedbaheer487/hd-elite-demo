/* Try a fabric: recolours HD Elite's own curved sofa photo while keeping its real light, folds and shadows. */
window.FEATURE = (() => {
 const F = { sand: ['Sand', 'رملي', '#d9c6a5'], stone: ['Stone', 'حجري', '#b9b4ab'], olive: ['Olive', 'زيتوني', '#7d8053'], rust: ['Rust', 'صدئي', '#b0603a'], petrol: ['Petrol', 'بترولي', '#2f5f6b'], plum: ['Plum', 'برقوقي', '#6b3a4c'], mustard: ['Mustard', 'خردلي', '#cf9a34'], black: ['Charcoal', 'فحمي', '#4a4848'] };
 const T = { boucle: ['Bouclé', 'بوكليه'], linen: ['Linen', 'كتان'], velvet: ['Velvet', 'مخمل'], leather: ['Leather', 'جلد'] };
 return KIT.feat({
  st: { col: 'rust', tex: 'velvet', cm: 340 },
  head: [['Try a fabric', 'جرّب القماش'], ['Same sofa. <em>Your colour.</em>', 'نفس الأريكة <em>بلونك.</em>'], ['This is a piece we built. Change the fabric and watch the light stay real.', 'هذه قطعة صنعناها بالفعل. غيّر القماش وسيبقى الضوء حقيقيًا.']],
  html: k => `<div class="k-g hd-g"><div class="hd-s k-st" id="hdS"><img src="media/sofa.jpg" alt="${k.tx(['A curved sofa by HD Elite', 'أريكة منحنية من إتش دي إيليت'])}"><i class="hd-c" id="hdC"></i><i class="hd-t" id="hdT"></i><p class="k-cap"><b id="hdN"></b><span id="hdW" dir="ltr"></span></p></div>
   <div class="k-card">${k.lab(['Colour', 'اللون'])}${k.sw('col', Object.entries(F).map(([a, b]) => [a, b, b[2]]))}${k.lab(['Fabric', 'نوع القماش'])}${k.seg('tex', Object.entries(T))}<div class="k-row"><span>${k.tx(['Width of your wall (cm)', 'عرض الجدار (سم)'])}</span>${k.num('cm', 200, 600, 20)}</div><p class="fine">${k.tx(['Colours on a screen are a guide. Fabric samples are at the showroom.', 'الألوان على الشاشة تقريبية، والعينات متوفرة في المعرض.'])}</p>${k.form({ day: ['See it at the showroom', 'شاهدها في المعرض'], times: ['14:30', '16:00', '18:00', '19:30', '21:00'], btn: ['Prepare this for my visit', 'جهزوها لزيارتي'] })}</div></div>`,
  draw: k => { k.$('#hdC').style.background = F[k.st.col][2]; k.$('#hdT').className = 'hd-t t-' + k.st.tex; k.$('#hdN').textContent = k.i ? `${T[k.st.tex][1]} ${F[k.st.col][1]}` : `${F[k.st.col][0]} ${T[k.st.tex][0].toLowerCase()}`; k.$('#hdW').textContent = (k.st.cm / 100).toFixed(1) + ' m'; },
  rec: k => ({ services: ['living'], pieces: 'Curved sofa', fabric: `${T[k.st.tex][0]}, ${F[k.st.col][0].toLowerCase()}`, size: (k.st.cm / 100).toFixed(1) + ' m' }),
  msg: k => k.tx([`Curved sofa in ${F[k.st.col][0].toLowerCase()} ${T[k.st.tex][0].toLowerCase()}, wall ${k.st.cm} cm`, `أريكة منحنية، ${T[k.st.tex][1]} ${F[k.st.col][1]}، الجدار ${k.st.cm} سم`])
 });
})();
