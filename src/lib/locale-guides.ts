export type Topic = "iphone" | "android" | "watermark";

export interface LocaleGuide {
  lang: string;
  topic: Topic;
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  steps: string[];
  tips: { h: string; p: string }[];
  faqs: { q: string; a: string }[];
  /** Last substantive content change (sitemap lastModified). */
  updated?: string;
}

const g = (lang: string, topic: Topic, slug: string, rest: Omit<LocaleGuide, "lang" | "topic" | "slug">): LocaleGuide => ({ lang, topic, slug, ...rest });

export const LOCALE_GUIDES: LocaleGuide[] = [
  // ───────── Español ─────────
  g("es", "iphone", "descargar-reels-instagram-iphone", {
    title: "Cómo Descargar Reels de Instagram en iPhone",
    description: "Guía paso a paso para descargar Reels de Instagram en iPhone y guardarlos en la app Fotos, gratis, con audio y sin app.",
    keywords: ["descargar reels iphone", "guardar reels en iphone", "descargar videos de instagram iphone", "como guardar reels en la galeria iphone"],
    intro: "En iPhone no hace falta instalar ninguna app: Safari descarga el Reel y luego lo pasas a Fotos con dos toques.",
    steps: ["Abre el Reel en Instagram, toca Compartir (✈️) y luego «Copiar enlace».", "Abre ReelSave en Safari y pega el enlace en el cuadro.", "Toca «Descargar vídeo» y confirma la descarga.", "Abre Archivos › Descargas, toca el vídeo, pulsa Compartir y elige «Guardar vídeo».", "El Reel ya está en la app Fotos, con audio."],
    tips: [
      { h: "¿No aparece el botón de descarga en Safari?", p: "Actualiza iOS a la última versión: desde iOS 13 Safari tiene un gestor de descargas integrado. Usa Safari en lugar de navegadores dentro de otras apps." },
      { h: "Atajo para la próxima vez", p: "En Safari, toca Compartir › «Añadir a pantalla de inicio» para abrir ReelSave como una app." },
    ],
    faqs: [
      { q: "¿Funciona en iPad?", a: "Sí, los pasos son los mismos en iPad con Safari." },
      { q: "¿Necesito una app de terceros?", a: "No. Solo Safari y la app Archivos, que vienen con el iPhone." },
      { q: "¿El vídeo se guarda con sonido?", a: "Sí, si Instagram reproduce el Reel con sonido. Si Instagram silenció o retiró una canción, la descarga tampoco la tendrá." },
    ],
  }),
  g("es", "android", "descargar-reels-instagram-android", {
    title: "Cómo Descargar Reels de Instagram en Android",
    description: "Descarga Reels de Instagram en Android y guárdalos en la Galería en segundos. Gratis, en HD y sin instalar apps.",
    keywords: ["descargar reels android", "guardar reels en galeria", "descargar videos de instagram android", "descargar reels en el celular"],
    intro: "En Android el Reel se descarga directamente con Chrome y aparece solo en la Galería o en Google Fotos.",
    steps: ["En Instagram, abre el Reel y toca Compartir (✈️) › «Copiar enlace».", "Abre ReelSave en Chrome y pega el enlace.", "Toca «Descargar vídeo».", "Abre la Galería o Google Fotos: el Reel está en la carpeta Descargas."],
    tips: [
      { h: "¿No ves el vídeo en la Galería?", p: "Abre la app Archivos › Descargas. Algunas galerías tardan unos segundos en mostrar archivos nuevos." },
      { h: "Úsalo como una app", p: "En Chrome toca ⋮ › «Añadir a pantalla de inicio» para tener ReelSave a un toque." },
    ],
    faqs: [
      { q: "¿Funciona en Samsung, Xiaomi y Motorola?", a: "Sí, en cualquier Android con un navegador moderno." },
      { q: "¿Necesito instalar un APK?", a: "No. Evita APKs desconocidos; ReelSave funciona en el navegador." },
      { q: "¿Cuánto ocupa un Reel?", a: "Normalmente entre 2 y 20 MB según la duración." },
    ],
  }),
  g("es", "watermark", "descargar-reels-sin-marca-de-agua", {
    title: "Descargar Reels de Instagram Sin Marca de Agua",
    description: "Cómo descargar Reels de Instagram sin la marca de agua que añade Instagram, con audio y sin recomprimir. Gratis y sin app.",
    keywords: ["descargar reels sin marca de agua", "reels sin marca de agua", "descargar reels sin logo", "quitar marca de agua reels"],
    intro: "La opción «Descargar» de Instagram añade su logo y el @usuario sobre el vídeo. Con ReelSave obtienes el archivo original, limpio.",
    steps: ["Copia el enlace del Reel desde Compartir (✈️).", "Pégalo en ReelSave.", "Toca «Descargar vídeo»: obtienes el MP4 original, sin marcas añadidas."],
    tips: [
      { h: "¿Por qué Instagram añade marca de agua?", p: "Para proteger a los creadores cuando se republica el contenido. Si reutilizas un Reel ajeno, pide permiso y da crédito." },
      { h: "Mejor que recortar o difuminar", p: "Recortar o difuminar la marca baja la calidad. Descargar el original es más limpio." },
    ],
    faqs: [
      { q: "¿Es legal?", a: "Depende del contenido y de las leyes de tu país. Descarga solo tu propio contenido o Reels que tengas permiso para guardar, y pide permiso antes de republicar." },
      { q: "¿Pierde calidad?", a: "ReelSave no recomprime el vídeo: guarda el MP4 que Instagram sirve para reproducirlo. La resolución depende de la subida original y no siempre es la más alta." },
      { q: "¿Mantiene la música?", a: "Sí, si Instagram reproduce el Reel con música. Una canción silenciada por Instagram no se puede recuperar." },
    ],
  }),

  // ───────── Deutsch ─────────
  g("de", "iphone", "instagram-reels-iphone-speichern", {
    title: "Instagram Reels auf dem iPhone Speichern (in die Fotos-App)",
    description: "So speicherst du Instagram Reels auf dem iPhone in der Fotos-App – kostenlos, mit Ton und ohne zusätzliche App.",
    keywords: ["instagram reels iphone speichern", "reels auf iphone herunterladen", "instagram video iphone speichern", "reels in fotos speichern"],
    intro: "Auf dem iPhone brauchst du keine App: Safari lädt das Reel herunter, danach landet es mit zwei Tipps in der Fotos-App.",
    steps: ["Reel in Instagram öffnen, auf Teilen (✈️) und „Link kopieren“ tippen.", "ReelSave in Safari öffnen und den Link einfügen.", "Auf „Video herunterladen“ tippen und bestätigen.", "In Dateien › Downloads das Video öffnen, Teilen › „Video sichern“ wählen.", "Fertig – das Reel ist mit Ton in deinen Fotos."],
    tips: [
      { h: "Kein Download-Button in Safari?", p: "Aktualisiere iOS. Ab iOS 13 hat Safari einen eingebauten Download-Manager. Nutze Safari statt In-App-Browsern." },
      { h: "Schneller Zugriff", p: "Teilen › „Zum Home-Bildschirm“ – dann öffnest du ReelSave wie eine App." },
    ],
    faqs: [
      { q: "Funktioniert das auch auf dem iPad?", a: "Ja, die Schritte sind identisch." },
      { q: "Brauche ich eine Drittanbieter-App?", a: "Nein, nur Safari und die Dateien-App." },
      { q: "Ist der Ton dabei?", a: "Ja, wenn Instagram das Reel mit Ton abspielt. Hat Instagram einen Song stummgeschaltet oder entfernt, fehlt er auch im Download." },
    ],
  }),
  g("de", "android", "instagram-reels-android-herunterladen", {
    title: "Instagram Reels auf Android Herunterladen (in die Galerie)",
    description: "Instagram Reels auf Android herunterladen und in der Galerie speichern – kostenlos, in HD, ohne App.",
    keywords: ["instagram reels android herunterladen", "reels in galerie speichern", "instagram video android speichern", "reels auf handy speichern"],
    intro: "Auf Android lädt Chrome das Reel direkt herunter. Es erscheint automatisch in der Galerie oder Google Fotos.",
    steps: ["In Instagram auf Teilen (✈️) › „Link kopieren“ tippen.", "ReelSave in Chrome öffnen und Link einfügen.", "Auf „Video herunterladen“ tippen.", "Galerie oder Google Fotos öffnen – das Reel liegt im Ordner Downloads."],
    tips: [
      { h: "Video nicht in der Galerie?", p: "Öffne die Dateien-App › Downloads. Manche Galerien zeigen neue Dateien erst nach ein paar Sekunden." },
      { h: "Wie eine App nutzen", p: "In Chrome ⋮ › „Zum Startbildschirm hinzufügen“." },
    ],
    faqs: [
      { q: "Geht das mit Samsung, Xiaomi, Pixel?", a: "Ja, auf jedem Android-Gerät mit aktuellem Browser." },
      { q: "Muss ich eine APK installieren?", a: "Nein. Meide unbekannte APKs – ReelSave läuft im Browser." },
      { q: "Wie groß ist ein Reel?", a: "Meist 2–20 MB, je nach Länge." },
    ],
  }),
  g("de", "watermark", "instagram-reels-ohne-wasserzeichen", {
    title: "Instagram Reels & Videos ohne Wasserzeichen herunterladen",
    description: "Instagram Reels und Videos ohne das Wasserzeichen herunterladen, das Instagram beim eigenen Download einblendet – mit Ton, ohne Neukomprimierung. Kostenlos, ohne App.",
    keywords: ["instagram reel download ohne wasserzeichen", "instagram reel downloader ohne wasserzeichen", "instagram video download ohne wasserzeichen", "instagram videos downloaden ohne wasserzeichen", "reels ohne wasserzeichen herunterladen"],
    intro: "Wenn du ein Reel über Instagrams eigene Download-Funktion speicherst, blendet Instagram sein Logo und den @Benutzernamen ins Video ein. Mit ReelSave speicherst du stattdessen das Video, das Instagram in der App abspielt – ohne diese Einblendung und ohne ein Wasserzeichen von uns.",
    steps: ["Reel-Link über Teilen (✈️) › „Link kopieren“ kopieren.", "Link in [ReelSave](/de) einfügen – die Prüfung startet automatisch.", "„Video herunterladen“ tippen. Die MP4-Datei wird ohne zusätzliches Wasserzeichen gespeichert."],
    tips: [
      { h: "Instagram Video ohne Wasserzeichen herunterladen", p: "Fast alle Videos auf Instagram sind heute Reels. Enthält der Link /reel/ oder /reels/, funktioniert er mit ReelSave genauso. Fotos, Beiträge mit /p/, Storys und Live-Videos werden nicht unterstützt." },
      { h: "Warum setzt Instagram ein Wasserzeichen?", p: "Damit Urheber beim Weiterverbreiten sichtbar bleiben. Fremde Reels daher nur mit Erlaubnis und Quellenangabe nutzen." },
      { h: "Was ist mit Wasserzeichen im Video selbst?", p: "Hat der Creator seinen Namen oder ein Logo direkt ins Video gesetzt – oder stammt das Reel von TikTok –, ist das Teil des Bildes und bleibt erhalten. ReelSave bearbeitet keine Videos und entfernt keine vorhandenen Wasserzeichen." },
      { h: "Qualität und Ton", p: "Du bekommst die MP4-Datei, die Instagram zum Abspielen ausliefert, mit Tonspur und ohne Neukomprimierung. Die Auflösung hängt vom Upload ab; 1080p oder 4K können wir nicht garantieren." },
      { h: "Auf dem Handy speichern", p: "Anleitungen für das [iPhone](/de/instagram-reels-iphone-speichern) und für [Android](/de/instagram-reels-android-herunterladen)." },
    ],
    faqs: [
      { q: "Ist das legal?", a: "Das hängt vom Inhalt und vom Recht deines Landes ab. Lade nur eigene Inhalte oder Reels herunter, für die du eine Erlaubnis hast, und frag vor dem erneuten Posten." },
      { q: "Verliert das Video Qualität?", a: "ReelSave komprimiert nicht neu, sondern speichert die MP4, die Instagram zum Abspielen ausliefert. Die Auflösung hängt vom Upload ab und ist nicht immer die höchste." },
      { q: "Bleibt die Musik erhalten?", a: "Ja, sofern Instagram das Reel mit Musik abspielt. Von Instagram stummgeschaltete Musik lässt sich nicht wiederherstellen." },
    ],
    updated: "2026-12-12",
  }),

  // ───────── 日本語 ─────────
  g("ja", "iphone", "insta-reel-hozon-iphone", {
    title: "iPhoneでインスタのリール・動画をカメラロールに保存する方法",
    description: "iPhoneでインスタのリール（動画）をカメラロール（写真アプリ）に保存する手順。Safariだけで保存でき、アプリ不要・無料。音が入らないときの確認方法も。",
    keywords: ["インスタ リール カメラロールに保存", "インスタ リール 保存 iphone", "インスタ動画 保存 iphone", "iphone リール 保存 方法"],
    intro: "iPhoneでインスタのリールや動画を保存するのに、アプリは必要ありません。Safariでリールをダウンロードし、「ファイル」アプリから2タップでカメラロール（写真アプリ）に移せます。",
    steps: ["Instagramでリールを開き、シェア（✈️）›「リンクをコピー」をタップ。", "SafariでReelSaveを開き、リンクを貼り付け。", "「動画を保存」をタップしてダウンロード。", "「ファイル」›「ダウンロード」で動画を開き、共有 ›「ビデオを保存」。", "カメラロールに音声付きで保存されます。"],
    tips: [
      { h: "Safariでダウンロードできない場合", p: "iOSを最新版にしてください。iOS 13以降のSafariにはダウンロード機能があります。アプリ内ブラウザではなくSafariを使いましょう。" },
      { h: "カメラロールに表示されない場合", p: "「ビデオを保存」をするまでは、動画は「ファイル」›「ダウンロード」にあり、写真アプリには表示されません。ダウンロードが途中で止まった場合は、通信環境を確認してもう一度保存してください。" },
      { h: "ホーム画面に追加", p: "Safariの共有 ›「ホーム画面に追加」で、ReelSaveをアプリのように使えます。保存方法の全体は[リールの保存方法](/ja)をご覧ください。" },
    ],
    faqs: [
      { q: "インスタの動画もiPhoneに保存できますか？", a: "Instagramの動画の多くはリールとして投稿されているので、リンクに /reel/ が含まれていれば同じ手順で保存できます。写真・通常の投稿（/p/）・ストーリーズ・ライブには対応していません。" },
      { q: "iPadでも使えますか？", a: "はい、手順は同じです。" },
      { q: "専用アプリは必要？", a: "いいえ。Safariと「ファイル」アプリだけで保存できます。" },
      { q: "音声も保存されますか？", a: "Instagramがそのリールを音声付きで再生していれば、音声も保存されます。Instagram側で音楽がミュート・削除されている場合は音は入りません。" },
    ],
    updated: "2026-12-12",
  }),
  g("ja", "android", "insta-reel-hozon-android", {
    title: "Androidでインスタのリールを保存する方法（ギャラリーに保存）",
    description: "Androidでインスタのリールをダウンロードしてギャラリーに保存。無料・高画質・アプリ不要。",
    keywords: ["インスタ リール 保存 android", "アンドロイド リール 保存", "インスタ 動画 保存 android", "リール ギャラリー 保存"],
    intro: "AndroidではChromeでそのままダウンロードでき、ギャラリーやGoogleフォトに自動で表示されます。",
    steps: ["Instagramでシェア（✈️）›「リンクをコピー」。", "ChromeでReelSaveを開き、リンクを貼り付け。", "「動画を保存」をタップ。", "ギャラリーまたはGoogleフォトの「Download」フォルダを確認。"],
    tips: [
      { h: "ギャラリーに表示されない場合", p: "「ファイル」アプリ ›「ダウンロード」を確認してください。反映に数秒かかることがあります。" },
      { h: "アプリのように使う", p: "Chromeの ⋮ ›「ホーム画面に追加」。" },
    ],
    faqs: [
      { q: "Galaxy、Xperia、AQUOSでも使える？", a: "はい、最新のブラウザがあるAndroid端末なら使えます。" },
      { q: "APKのインストールは必要？", a: "不要です。不明なAPKは避け、ブラウザで使ってください。" },
      { q: "1本の容量は？", a: "長さによりますが、通常2〜20MBです。" },
    ],
  }),
  g("ja", "watermark", "insta-reel-hozon-sukashi-nashi", {
    title: "インスタのリールを透かし（ロゴ）なしで保存する方法",
    description: "インスタのリールを、Instagram標準の保存で入るロゴ・ユーザー名なしで保存する方法。音声付き・再圧縮なし・無料・アプリ不要。",
    keywords: ["インスタ リール 保存 透かしなし", "リール ロゴなし 保存", "リール ウォーターマーク なし"],
    intro: "Instagram標準の「ダウンロード」で保存すると、動画にInstagramのロゴと@ユーザー名が入ります。ReelSaveでは、Instagramがアプリ内で再生している、ロゴの入っていない動画をMP4で保存できます。ReelSave独自の透かしも入りません。",
    steps: ["シェア（✈️）からリールのリンクをコピー。", "[ReelSave](/ja)に貼り付け。", "「動画を保存」をタップ。透かしを追加せずにMP4で保存されます。"],
    tips: [
      { h: "なぜ透かしが入るの？", p: "再投稿時に投稿者を守るためです。他人のリールを使う場合は許可を取り、クレジットを記載しましょう。" },
      { h: "動画にもともと入っている透かしは？", p: "投稿者が動画自体に名前やロゴを入れている場合や、TikTokからの転載で透かしが残っている場合は、映像の一部なのでそのまま残ります。ReelSaveは動画の編集や透かしの削除は行いません。" },
      { h: "トリミングよりきれい", p: "透かしを切り取ったりぼかしたりすると画質が落ちます。ロゴの入っていない動画を保存するほうがきれいです。" },
    ],
    faqs: [
      { q: "保存すると相手にバレますか？", a: "ReelSaveはInstagramにログインせず、投稿者に通知を送る仕組みもありません。ただし、Instagram側の仕様についてはReelSaveでは保証できません。" },
      { q: "画質は落ちますか？", a: "ReelSaveは再圧縮せず、Instagramが再生用に配信しているMP4を保存します。解像度は元の投稿によって異なり、常に最高画質とは限りません。" },
      { q: "音楽も残りますか？", a: "Instagramで音楽付きで再生されていれば残ります。Instagram側でミュートされた音楽は復元できません。" },
    ],
    updated: "2026-12-12",
  }),

  // ───────── Français ─────────
  g("fr", "iphone", "telecharger-reels-instagram-iphone", {
    title: "Télécharger un Reel Instagram sur iPhone",
    description: "Comment télécharger les Reels Instagram sur iPhone et les enregistrer dans Photos – gratuit, avec le son, sans appli.",
    keywords: ["télécharger reel instagram iphone", "enregistrer reel iphone", "télécharger vidéo instagram iphone", "reel dans la pellicule iphone"],
    intro: "Sur iPhone, aucune appli n’est nécessaire : Safari télécharge le Reel, puis deux touches suffisent pour l’envoyer dans Photos.",
    steps: ["Ouvrez le Reel, touchez Partager (✈️) puis « Copier le lien ».", "Ouvrez ReelSave dans Safari et collez le lien.", "Touchez « Télécharger la vidéo ».", "Dans Fichiers › Téléchargements, ouvrez la vidéo, Partager › « Enregistrer la vidéo ».", "Le Reel est dans Photos, avec le son."],
    tips: [
      { h: "Pas de bouton de téléchargement ?", p: "Mettez iOS à jour : Safari gère les téléchargements depuis iOS 13. Utilisez Safari plutôt qu’un navigateur intégré." },
      { h: "Raccourci", p: "Partager › « Sur l’écran d’accueil » pour ouvrir ReelSave comme une appli." },
    ],
    faqs: [
      { q: "Ça marche sur iPad ?", a: "Oui, mêmes étapes." },
      { q: "Faut-il une appli tierce ?", a: "Non, Safari et l’app Fichiers suffisent." },
      { q: "Le son est-il conservé ?", a: "Oui, si Instagram diffuse le Reel avec le son. Une musique coupée ou retirée par Instagram sera aussi absente du fichier." },
    ],
  }),
  g("fr", "android", "telecharger-reels-instagram-android", {
    title: "Télécharger un Reel Instagram sur Android (dans la Galerie)",
    description: "Téléchargez les Reels Instagram sur Android et retrouvez-les dans la Galerie. Gratuit, HD, sans appli.",
    keywords: ["télécharger reel instagram android", "enregistrer reel galerie", "télécharger vidéo instagram android", "reel sur téléphone"],
    intro: "Sur Android, Chrome télécharge directement le Reel, qui apparaît dans la Galerie ou Google Photos.",
    steps: ["Dans Instagram : Partager (✈️) › « Copier le lien ».", "Ouvrez ReelSave dans Chrome et collez le lien.", "Touchez « Télécharger la vidéo ».", "Ouvrez la Galerie ou Google Photos, dossier Download."],
    tips: [
      { h: "Vidéo absente de la Galerie ?", p: "Regardez dans Fichiers › Téléchargements ; certaines galeries mettent quelques secondes." },
      { h: "Comme une appli", p: "Chrome ⋮ › « Ajouter à l’écran d’accueil »." },
    ],
    faqs: [
      { q: "Compatible Samsung, Xiaomi, Pixel ?", a: "Oui, tout Android avec un navigateur récent." },
      { q: "Faut-il installer un APK ?", a: "Non. Évitez les APK inconnus : ReelSave fonctionne dans le navigateur." },
      { q: "Quelle taille fait un Reel ?", a: "Généralement 2 à 20 Mo." },
    ],
  }),
  g("fr", "watermark", "telecharger-reels-sans-filigrane", {
    title: "Télécharger des Reels Instagram Sans Filigrane",
    description: "Téléchargez les Reels Instagram sans le filigrane ajouté par Instagram, avec le son et sans recompression. Gratuit, sans appli.",
    keywords: ["télécharger reels sans filigrane", "reel instagram sans logo", "enlever filigrane reel", "reels sans watermark"],
    intro: "Le bouton « Télécharger » d’Instagram ajoute le logo et le @pseudo. ReelSave vous donne le fichier original, propre.",
    steps: ["Copiez le lien du Reel via Partager (✈️).", "Collez-le dans ReelSave.", "Touchez « Télécharger la vidéo » : vous obtenez le MP4 d’origine, sans marque ajoutée."],
    tips: [
      { h: "Pourquoi un filigrane ?", p: "Pour protéger les créateurs. Pour réutiliser le Reel d’un autre, demandez l’autorisation et créditez-le." },
      { h: "Mieux que recadrer", p: "Recadrer ou flouter dégrade l’image ; le fichier d’origine est plus net." },
    ],
    faqs: [
      { q: "Est-ce légal ?", a: "Cela dépend du contenu et de la loi de votre pays. Téléchargez uniquement vos propres contenus ou ceux que vous avez le droit de garder, et demandez l’autorisation avant de republier." },
      { q: "Perte de qualité ?", a: "ReelSave ne recompresse pas la vidéo : il enregistre le MP4 qu’Instagram diffuse. La résolution dépend de la publication d’origine et n’est pas toujours la plus élevée." },
      { q: "La musique est-elle conservée ?", a: "Oui, si Instagram diffuse le Reel avec la musique. Une musique coupée par Instagram ne peut pas être récupérée." },
    ],
  }),

  // ───────── Português ─────────
  g("pt", "iphone", "baixar-reels-instagram-iphone", {
    title: "Como Baixar Reels do Instagram no iPhone (Salvar na Galeria)",
    description: "Passo a passo para baixar Reels do Instagram no iPhone e salvar no app Fotos – grátis, com áudio e sem app.",
    keywords: ["baixar reels iphone", "salvar reels no iphone", "baixar vídeo do instagram iphone", "salvar reels na galeria iphone"],
    intro: "No iPhone você não precisa de app: o Safari baixa o Reel e com dois toques ele vai para o app Fotos.",
    steps: ["Abra o Reel, toque em Compartilhar (✈️) › “Copiar link”.", "Abra o ReelSave no Safari e cole o link.", "Toque em “Baixar vídeo”.", "Em Arquivos › Downloads, abra o vídeo e toque em Compartilhar › “Salvar Vídeo”.", "Pronto: o Reel está no Fotos, com áudio."],
    tips: [
      { h: "Não aparece o botão de download?", p: "Atualize o iOS: o Safari tem gerenciador de downloads desde o iOS 13. Use o Safari, não o navegador de outros apps." },
      { h: "Atalho", p: "Compartilhar › “Adicionar à Tela de Início” para abrir o ReelSave como app." },
    ],
    faqs: [
      { q: "Funciona no iPad?", a: "Sim, os passos são os mesmos." },
      { q: "Preciso de app de terceiros?", a: "Não, só Safari e o app Arquivos." },
      { q: "Salva com som?", a: "Sim, se o Instagram reproduz o Reel com som. Se o Instagram silenciou ou removeu uma música, ela também não estará no download." },
    ],
  }),
  g("pt", "android", "baixar-reels-instagram-android", {
    title: "Como Baixar Reels do Instagram no Android",
    description: "Baixe Reels do Instagram no Android e salve na Galeria em segundos. Grátis, em HD e sem instalar app.",
    keywords: ["baixar reels android", "salvar reels na galeria", "baixar vídeo do instagram no celular", "baixar reels no celular"],
    intro: "No Android o Chrome baixa o Reel direto, e ele aparece na Galeria ou no Google Fotos.",
    steps: ["No Instagram: Compartilhar (✈️) › “Copiar link”.", "Abra o ReelSave no Chrome e cole o link.", "Toque em “Baixar vídeo”.", "Abra a Galeria ou o Google Fotos, pasta Download."],
    tips: [
      { h: "O vídeo não aparece na Galeria?", p: "Veja em Arquivos › Downloads; algumas galerias demoram alguns segundos." },
      { h: "Use como app", p: "Chrome ⋮ › “Adicionar à tela inicial”." },
    ],
    faqs: [
      { q: "Funciona em Samsung, Motorola, Xiaomi?", a: "Sim, em qualquer Android com navegador atualizado." },
      { q: "Preciso instalar APK?", a: "Não. Evite APKs desconhecidos; o ReelSave roda no navegador." },
      { q: "Quanto ocupa um Reel?", a: "Normalmente de 2 a 20 MB." },
    ],
  }),
  g("pt", "watermark", "baixar-reels-sem-marca-dagua", {
    title: "Baixar Reels do Instagram Sem Marca d'Água",
    description: "Como baixar Reels do Instagram sem a marca d'água que o próprio Instagram coloca: com áudio, sem recompressão e direto no celular. Grátis e sem app.",
    keywords: ["baixar reels instagram sem marca d'água", "baixar reels do instagram sem marca d'água", "reels sem marca d'água", "baixar reels sem logo"],
    intro: "Quando você usa o botão “Baixar” do próprio Instagram, o vídeo sai com o logo do Instagram e o @usuário. Com o ReelSave você salva o vídeo como o Instagram o reproduz no app: sem essa marca e sem nenhuma marca d'água nossa.",
    steps: ["Copie o link do Reel em Compartilhar (✈️) › “Copiar link”.", "Cole no [ReelSave](/pt). A verificação começa sozinha.", "Toque em “Baixar vídeo”: o MP4 é salvo sem marca d'água adicionada."],
    tips: [
      { h: "Download do Instagram x ReelSave", p: "O download do Instagram coloca logo e @usuário, só aparece em alguns Reels e muitas vezes tira a música protegida. O ReelSave não adiciona marca, funciona com qualquer link de Reel público e mantém o áudio que o Instagram toca naquele Reel." },
      { h: "E a marca que já está no vídeo?", p: "Se o criador colocou o nome ou um logo dentro do próprio vídeo, ou se o Reel veio do TikTok, isso faz parte da imagem e continua lá. O ReelSave não edita vídeos nem remove marcas que já existem." },
      { h: "Áudio e qualidade", p: "Você recebe o MP4 que o Instagram entrega para reprodução, com o áudio e sem recompressão. A resolução depende do envio original; não garantimos 1080p nem 4K. Música silenciada pelo Instagram não volta." },
      { h: "Salvar no celular", p: "No Android, o vídeo vai para Downloads e aparece na Galeria. No iPhone, ele fica em Arquivos; toque em Compartilhar › “Salvar Vídeo” para levar ao app Fotos. Passo a passo: [iPhone](/pt/baixar-reels-instagram-iphone) e [Android](/pt/baixar-reels-instagram-android)." },
      { h: "Por que o Instagram põe marca d'água?", p: "Para proteger os criadores. Ao reutilizar Reels de outras pessoas, peça permissão e dê os créditos." },
    ],
    faqs: [
      { q: "É legal?", a: "Depende do conteúdo e da lei do seu país. Baixe apenas seu próprio conteúdo ou Reels que você tem permissão para salvar, e peça autorização antes de repostar." },
      { q: "Perde qualidade?", a: "O ReelSave não recomprime o vídeo: ele salva o MP4 que o Instagram entrega para reprodução. A resolução depende do envio original e nem sempre é a mais alta." },
      { q: "Mantém a música?", a: "Sim, se o Instagram reproduz o Reel com música. Uma música silenciada pelo Instagram não pode ser recuperada." },
      { q: "Funciona no celular?", a: "Sim. O ReelSave funciona no navegador do Android e do iPhone, sem instalar nada." },
    ],
    updated: "2026-12-12",
  }),

  // ───────── Русский ─────────
  g("ru", "iphone", "skachat-rils-iphone", {
    title: "Как Скачать Рилс из Инстаграма на iPhone (Сохранить в Фото)",
    description: "Пошаговая инструкция: как скачать Reels из Instagram на iPhone и сохранить в «Фото» — бесплатно, со звуком, без приложений.",
    keywords: ["скачать рилс на айфон", "сохранить рилс iphone", "скачать видео из инстаграма на айфон", "рилс в галерею айфон"],
    intro: "На iPhone приложение не нужно: Safari скачает Reels, а затем в два касания видео окажется в «Фото».",
    steps: ["Откройте Reels, нажмите «Поделиться» (✈️) › «Копировать ссылку».", "Откройте ReelSave в Safari и вставьте ссылку.", "Нажмите «Скачать видео».", "В «Файлы» › «Загрузки» откройте видео: «Поделиться» › «Сохранить видео».", "Готово — Reels в «Фото» со звуком."],
    tips: [
      { h: "Нет кнопки загрузки в Safari?", p: "Обновите iOS: менеджер загрузок есть в Safari начиная с iOS 13. Используйте Safari, а не встроенный браузер других приложений." },
      { h: "Ярлык", p: "«Поделиться» › «На экран „Домой“» — ReelSave будет открываться как приложение." },
    ],
    faqs: [
      { q: "Работает на iPad?", a: "Да, шаги те же." },
      { q: "Нужно стороннее приложение?", a: "Нет, только Safari и «Файлы»." },
      { q: "Звук сохраняется?", a: "Да, если Instagram воспроизводит Reels со звуком. Если Instagram отключил или удалил трек, в скачанном файле его тоже не будет." },
    ],
  }),
  g("ru", "android", "skachat-rils-android", {
    title: "Как Скачать Рилс из Инстаграма на Android (в Галерею)",
    description: "Скачивайте Reels из Instagram на Android и сохраняйте в Галерею. Бесплатно, в HD, без установки приложений.",
    keywords: ["скачать рилс на андроид", "сохранить рилс в галерею", "скачать видео из инстаграма на телефон", "скачать рилс на телефон"],
    intro: "На Android Chrome сразу скачивает Reels, и видео появляется в Галерее или Google Фото.",
    steps: ["В Instagram: «Поделиться» (✈️) › «Копировать ссылку».", "Откройте ReelSave в Chrome и вставьте ссылку.", "Нажмите «Скачать видео».", "Откройте Галерею или Google Фото, папка Download."],
    tips: [
      { h: "Видео нет в Галерее?", p: "Проверьте «Файлы» › «Загрузки»; некоторым галереям нужно несколько секунд." },
      { h: "Как приложение", p: "Chrome ⋮ › «Добавить на главный экран»." },
    ],
    faqs: [
      { q: "Работает на Samsung, Xiaomi, Honor?", a: "Да, на любом Android с современным браузером." },
      { q: "Нужно ставить APK?", a: "Нет. Избегайте неизвестных APK — ReelSave работает в браузере." },
      { q: "Сколько весит Reels?", a: "Обычно 2–20 МБ." },
    ],
  }),
  g("ru", "watermark", "skachat-rils-bez-vodyanogo-znaka", {
    title: "Скачать Рилс без Водяного Знака (Со Звуком)",
    description: "Как скачать Reels из Instagram без водяного знака, который добавляет Instagram: со звуком и без пересжатия. Бесплатно.",
    keywords: ["скачать рилс без водяного знака", "рилс без логотипа", "убрать водяной знак рилс", "скачать reels без watermark"],
    intro: "Встроенная загрузка Instagram добавляет логотип и @имя. ReelSave даёт чистый оригинальный файл.",
    steps: ["Скопируйте ссылку через «Поделиться» (✈️).", "Вставьте её в ReelSave.", "Нажмите «Скачать видео» — получите оригинальный MP4 без добавленных отметок."],
    tips: [
      { h: "Зачем Instagram добавляет знак?", p: "Чтобы защитить авторов. Чужие Reels используйте только с разрешением и указанием автора." },
      { h: "Лучше, чем обрезка", p: "Обрезка или размытие портят качество; оригинал чище." },
    ],
    faqs: [
      { q: "Это законно?", a: "Это зависит от контента и законов вашей страны. Скачивайте только свой контент или Reels, на которые у вас есть разрешение, и спрашивайте автора перед повторной публикацией." },
      { q: "Качество теряется?", a: "ReelSave не пересжимает видео, а сохраняет MP4, который Instagram отдаёт для воспроизведения. Разрешение зависит от исходной загрузки и не всегда максимальное." },
      { q: "Музыка остаётся?", a: "Да, если Instagram воспроизводит Reels с музыкой. Отключённую Instagram музыку восстановить нельзя." },
    ],
  }),

  // ───────── Italiano ─────────
  g("it", "iphone", "scaricare-reel-instagram-iphone", {
    title: "Come Scaricare Reel di Instagram su iPhone (Salvare in Foto)",
    description: "Guida per scaricare i Reel di Instagram su iPhone e salvarli in Foto: gratis, con audio e senza app.",
    keywords: ["scaricare reel iphone", "salvare reel su iphone", "scaricare video instagram iphone", "salvare reel nel rullino"],
    intro: "Su iPhone non serve nessuna app: Safari scarica il Reel e con due tocchi finisce in Foto.",
    steps: ["Apri il Reel, tocca Condividi (✈️) › “Copia link”.", "Apri ReelSave in Safari e incolla il link.", "Tocca “Scarica video”.", "In File › Download apri il video, poi Condividi › “Salva video”.", "Il Reel è in Foto, con audio."],
    tips: [
      { h: "Nessun pulsante di download?", p: "Aggiorna iOS: Safari gestisce i download da iOS 13. Usa Safari, non il browser interno di altre app." },
      { h: "Scorciatoia", p: "Condividi › “Aggiungi alla schermata Home”." },
    ],
    faqs: [
      { q: "Funziona su iPad?", a: "Sì, stessi passaggi." },
      { q: "Serve un’app di terze parti?", a: "No, bastano Safari e l’app File." },
      { q: "C’è l’audio?", a: "Sì, se Instagram riproduce il Reel con l’audio. Se Instagram ha silenziato o rimosso un brano, mancherà anche nel file." },
    ],
  }),
  g("it", "android", "scaricare-reel-instagram-android", {
    title: "Come Scaricare Reel di Instagram su Android (nella Galleria)",
    description: "Scarica i Reel di Instagram su Android e trovali nella Galleria. Gratis, HD, senza app.",
    keywords: ["scaricare reel android", "salvare reel in galleria", "scaricare video instagram android", "scaricare reel sul telefono"],
    intro: "Su Android Chrome scarica direttamente il Reel, che compare nella Galleria o in Google Foto.",
    steps: ["In Instagram: Condividi (✈️) › “Copia link”.", "Apri ReelSave in Chrome e incolla il link.", "Tocca “Scarica video”.", "Apri la Galleria o Google Foto, cartella Download."],
    tips: [
      { h: "Il video non è in Galleria?", p: "Controlla File › Download; alcune gallerie impiegano qualche secondo." },
      { h: "Come un’app", p: "Chrome ⋮ › “Aggiungi a schermata Home”." },
    ],
    faqs: [
      { q: "Funziona su Samsung, Xiaomi, Oppo?", a: "Sì, su qualsiasi Android con browser aggiornato." },
      { q: "Devo installare un APK?", a: "No. Evita APK sconosciuti: ReelSave funziona nel browser." },
      { q: "Quanto pesa un Reel?", a: "Di solito 2–20 MB." },
    ],
  }),
  g("it", "watermark", "scaricare-reel-senza-filigrana", {
    title: "Scaricare Reel di Instagram Senza Filigrana",
    description: "Come scaricare i Reel di Instagram senza la filigrana aggiunta da Instagram, con audio e senza ricompressione. Gratis e senza app.",
    keywords: ["scaricare reel senza filigrana", "reel senza logo", "togliere filigrana reel", "reel instagram senza watermark"],
    intro: "Il download integrato di Instagram aggiunge logo e @nomeutente. ReelSave ti dà il file originale, pulito.",
    steps: ["Copia il link del Reel da Condividi (✈️).", "Incollalo su ReelSave.", "Tocca “Scarica video”: ottieni l’MP4 originale senza marchi aggiunti."],
    tips: [
      { h: "Perché la filigrana?", p: "Per tutelare i creatori. Per riusare Reel altrui chiedi il permesso e cita l’autore." },
      { h: "Meglio che ritagliare", p: "Ritagliare o sfocare riduce la qualità; l’originale è più nitido." },
    ],
    faqs: [
      { q: "È legale?", a: "Dipende dal contenuto e dalle leggi del tuo Paese. Scarica solo contenuti tuoi o Reel che hai il permesso di salvare, e chiedi prima di ripubblicare." },
      { q: "Si perde qualità?", a: "ReelSave non ricomprime il video: salva l’MP4 che Instagram usa per la riproduzione. La risoluzione dipende dal caricamento originale e non è sempre la più alta." },
      { q: "Resta la musica?", a: "Sì, se Instagram riproduce il Reel con la musica. Un brano silenziato da Instagram non si può recuperare." },
    ],
  }),

  // ───────── Nederlands ─────────
  g("nl", "iphone", "instagram-reels-downloaden-iphone", {
    title: "Instagram Reels Downloaden op iPhone (Opslaan in Foto’s)",
    description: "Zo download je Instagram Reels op je iPhone en bewaar je ze in Foto’s – gratis, met geluid, zonder app.",
    keywords: ["instagram reels downloaden iphone", "reels opslaan iphone", "instagram video opslaan iphone", "reels in foto’s zetten"],
    intro: "Op de iPhone heb je geen app nodig: Safari downloadt de Reel en met twee tikken staat hij in Foto’s.",
    steps: ["Open de Reel, tik op Delen (✈️) › ‘Link kopiëren’.", "Open ReelSave in Safari en plak de link.", "Tik op ‘Video downloaden’.", "Open in Bestanden › Downloads de video en kies Deel › ‘Bewaar video’.", "Klaar: de Reel staat met geluid in Foto’s."],
    tips: [
      { h: "Geen downloadknop in Safari?", p: "Werk iOS bij: Safari heeft sinds iOS 13 een downloadbeheerder. Gebruik Safari, niet de ingebouwde browser van andere apps." },
      { h: "Snelkoppeling", p: "Deel › ‘Zet op beginscherm’." },
    ],
    faqs: [
      { q: "Werkt het op iPad?", a: "Ja, dezelfde stappen." },
      { q: "Heb ik een extra app nodig?", a: "Nee, alleen Safari en Bestanden." },
      { q: "Zit het geluid erbij?", a: "Ja, als Instagram de Reel met geluid afspeelt. Heeft Instagram een nummer gedempt of verwijderd, dan zit het ook niet in de download." },
    ],
  }),
  g("nl", "android", "instagram-reels-downloaden-android", {
    title: "Instagram Reels Downloaden op Android (in de Galerij)",
    description: "Download Instagram Reels op Android en bewaar ze in je Galerij. Gratis, HD, zonder app.",
    keywords: ["instagram reels downloaden android", "reels opslaan in galerij", "instagram video downloaden android", "reels op telefoon opslaan"],
    intro: "Op Android downloadt Chrome de Reel direct; hij verschijnt in de Galerij of Google Foto’s.",
    steps: ["In Instagram: Delen (✈️) › ‘Link kopiëren’.", "Open ReelSave in Chrome en plak de link.", "Tik op ‘Video downloaden’.", "Open de Galerij of Google Foto’s, map Download."],
    tips: [
      { h: "Video niet in de Galerij?", p: "Kijk in Bestanden › Downloads; sommige galerijen hebben een paar seconden nodig." },
      { h: "Gebruik als app", p: "Chrome ⋮ › ‘Toevoegen aan startscherm’." },
    ],
    faqs: [
      { q: "Werkt het op Samsung, Pixel, Xiaomi?", a: "Ja, op elke Android met een moderne browser." },
      { q: "Moet ik een APK installeren?", a: "Nee. Vermijd onbekende APK’s; ReelSave werkt in de browser." },
      { q: "Hoe groot is een Reel?", a: "Meestal 2–20 MB." },
    ],
  }),
  g("nl", "watermark", "instagram-reels-downloaden-zonder-watermerk", {
    title: "Instagram Reel downloaden zonder watermerk",
    description: "Instagram Reel downloaden zonder het watermerk dat Instagram zelf toevoegt: met geluid, zonder hercompressie en direct op je telefoon. Gratis en zonder app.",
    keywords: ["instagram reel downloaden zonder watermerk", "reel downloaden zonder watermerk", "instagram reels downloaden zonder watermerk", "reels zonder logo"],
    intro: "Download je een Reel via de knop van Instagram zelf, dan staan het Instagram-logo en de @gebruikersnaam in beeld. Met ReelSave sla je de video op zoals Instagram hem in de app afspeelt: zonder die markering en zonder watermerk van ons.",
    steps: ["Kopieer de Reel-link via Delen (✈️) › ‘Link kopiëren’.", "Plak de link in [ReelSave](/nl). De controle start vanzelf.", "Tik op ‘Video downloaden’: de MP4 wordt opgeslagen zonder extra watermerk."],
    tips: [
      { h: "Waarom zet Instagram er een watermerk op?", p: "Zodat de maker zichtbaar blijft als een Reel wordt gedeeld. Gebruik Reels van anderen alleen met toestemming en bronvermelding." },
      { h: "En een watermerk dat al in de video zit?", p: "Heeft de maker zijn naam of logo in de video zelf gezet, of komt de Reel van TikTok, dan hoort dat bij het beeld en blijft het staan. ReelSave bewerkt geen video’s en verwijdert geen bestaande watermerken." },
      { h: "Reel opslaan op je telefoon", p: "Op Android komt de video in Downloads en in je Galerij. Op iPhone staat hij eerst in Bestanden; kies Deel › ‘Bewaar video’ om hem naar Foto’s te zetten. Stap voor stap: [iPhone](/nl/instagram-reels-downloaden-iphone) en [Android](/nl/instagram-reels-downloaden-android)." },
    ],
    faqs: [
      { q: "Is het legaal?", a: "Dat hangt af van de content en de wet in je land. Download alleen je eigen content of Reels waarvoor je toestemming hebt, en vraag het de maker voordat je iets opnieuw plaatst." },
      { q: "Verlies je kwaliteit?", a: "ReelSave comprimeert de video niet opnieuw: je krijgt de MP4 die Instagram afspeelt. De resolutie hangt af van de upload en is niet altijd de hoogste." },
      { q: "Blijft de muziek erin?", a: "Ja, als Instagram de Reel met muziek afspeelt. Muziek die Instagram heeft gedempt, komt niet terug." },
    ],
    updated: "2026-12-12",
  }),

  // ───────── Polski ─────────
  g("pl", "iphone", "jak-pobrac-rolke-z-instagrama-iphone", {
    title: "Jak Pobrać Rolkę z Instagrama na iPhone (Zapisz w Zdjęciach)",
    description: "Krok po kroku: jak pobrać rolki z Instagrama na iPhone i zapisać w Zdjęciach – za darmo, z dźwiękiem, bez aplikacji.",
    keywords: ["jak pobrać rolkę z instagrama na iphone", "pobierz rolki iphone", "zapisz rolkę na iphone", "pobierz film z instagrama iphone"],
    intro: "Na iPhonie nie potrzebujesz aplikacji: Safari pobierze rolkę, a dwoma dotknięciami trafi ona do Zdjęć.",
    steps: ["Otwórz rolkę, dotknij Udostępnij (✈️) › „Kopiuj link”.", "Otwórz ReelSave w Safari i wklej link.", "Dotknij „Pobierz film”.", "W Pliki › Pobrane otwórz film i wybierz Udostępnij › „Zachowaj wideo”.", "Gotowe – rolka jest w Zdjęciach, z dźwiękiem."],
    tips: [
      { h: "Brak przycisku pobierania w Safari?", p: "Zaktualizuj iOS – Safari ma menedżer pobierania od iOS 13. Używaj Safari, nie przeglądarki wbudowanej w inne aplikacje." },
      { h: "Skrót", p: "Udostępnij › „Do ekranu początkowego”." },
    ],
    faqs: [
      { q: "Czy działa na iPadzie?", a: "Tak, kroki są takie same." },
      { q: "Czy potrzebuję aplikacji?", a: "Nie, wystarczą Safari i Pliki." },
      { q: "Czy jest dźwięk?", a: "Tak, jeśli Instagram odtwarza rolkę z dźwiękiem. Utworu wyciszonego lub usuniętego przez Instagram nie będzie też w pobranym pliku." },
    ],
  }),
  g("pl", "android", "jak-pobrac-rolke-z-instagrama-android", {
    title: "Jak Pobrać Rolkę z Instagrama na Androida (do Galerii)",
    description: "Pobieraj rolki z Instagrama na Androida i zapisuj w Galerii. Za darmo, w HD, bez instalowania aplikacji.",
    keywords: ["jak pobrać rolkę z instagrama na androida", "pobierz rolki android", "zapisz rolkę w galerii", "pobierz film z instagrama na telefon"],
    intro: "Na Androidzie Chrome od razu pobiera rolkę, a ta pojawia się w Galerii lub Zdjęciach Google.",
    steps: ["W Instagramie: Udostępnij (✈️) › „Kopiuj link”.", "Otwórz ReelSave w Chrome i wklej link.", "Dotknij „Pobierz film”.", "Otwórz Galerię lub Zdjęcia Google, folder Download."],
    tips: [
      { h: "Nie ma filmu w Galerii?", p: "Sprawdź Pliki › Pobrane; niektóre galerie potrzebują kilku sekund." },
      { h: "Jak aplikacja", p: "Chrome ⋮ › „Dodaj do ekranu głównego”." },
    ],
    faqs: [
      { q: "Czy działa na Samsungu, Xiaomi, Motoroli?", a: "Tak, na każdym Androidzie z nowoczesną przeglądarką." },
      { q: "Czy muszę instalować APK?", a: "Nie. Unikaj nieznanych plików APK – ReelSave działa w przeglądarce." },
      { q: "Ile waży rolka?", a: "Zwykle 2–20 MB." },
    ],
  }),
  g("pl", "watermark", "pobierz-rolki-bez-znaku-wodnego", {
    title: "Pobierz Rolki z Instagrama Bez Znaku Wodnego",
    description: "Jak pobrać rolki z Instagrama bez znaku wodnego dodawanego przez Instagram, z dźwiękiem i bez ponownej kompresji. Za darmo, bez aplikacji.",
    keywords: ["pobierz rolki bez znaku wodnego", "rolki bez logo", "usunąć znak wodny rolki", "instagram reels bez znaku wodnego"],
    intro: "Wbudowane pobieranie Instagrama dodaje logo i @nazwę. ReelSave daje czysty, oryginalny plik.",
    steps: ["Skopiuj link do rolki przez Udostępnij (✈️).", "Wklej go w ReelSave.", "Dotknij „Pobierz film” – otrzymasz oryginalny MP4 bez dodanych oznaczeń."],
    tips: [
      { h: "Dlaczego Instagram dodaje znak wodny?", p: "Aby chronić twórców. Cudze rolki wykorzystuj tylko za zgodą i z oznaczeniem autora." },
      { h: "Lepsze niż przycinanie", p: "Przycinanie lub rozmywanie obniża jakość; oryginał jest ostrzejszy." },
    ],
    faqs: [
      { q: "Czy to legalne?", a: "To zależy od treści i prawa w twoim kraju. Pobieraj tylko własne treści lub rolki, na które masz zgodę, i zapytaj autora przed ponowną publikacją." },
      { q: "Czy tracę jakość?", a: "ReelSave nie kompresuje filmu ponownie: zapisuje plik MP4, który Instagram udostępnia do odtwarzania. Rozdzielczość zależy od oryginalnego przesłania i nie zawsze jest najwyższa." },
      { q: "Czy muzyka zostaje?", a: "Tak, jeśli Instagram odtwarza rolkę z muzyką. Wyciszonej przez Instagram muzyki nie da się przywrócić." },
    ],
  }),
];

export const guidesFor = (lang: string) => LOCALE_GUIDES.filter((x) => x.lang === lang);
export const getLocaleGuide = (lang: string, slug: string) => LOCALE_GUIDES.find((x) => x.lang === lang && x.slug === slug);
