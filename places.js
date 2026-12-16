// Catálogo de lugares para la sección "Lugares" (swipe).
// id, c (tk = Tokio, ky = Kioto/excursión desde Kioto), n (nombre), jp, a (zona), k (categoría),
// t (etiquetas para recomendar), d (una línea), tip (opcional), w (artículo de Wikipedia en inglés, para la foto),
// q (búsqueda), g (búsqueda en Google Maps cuando el nombre no alcanza).
window.PLACES = [
/* ===================== TOKIO ===================== */
// templos y santuarios
{id:'sensoji',g:'Senso-ji',c:'tk',n:'Sensō-ji',jp:'浅草寺',a:'Asakusa',k:'Templo',t:['templo','historia','iconico','fotos'],d:'El templo más antiguo de Tokio, con la calle Nakamise llena de puestos.',tip:'De noche está iluminado y casi vacío.',w:'Sensō-ji'},
{id:'meiji',c:'tk',n:'Meiji Jingū',jp:'明治神宮',a:'Harajuku',k:'Santuario',t:['templo','naturaleza','tranqui','iconico'],d:'Santuario sintoísta dentro de un bosque enorme, a pasos de Harajuku.',w:'Meiji Shrine'},
{id:'nezu',c:'tk',n:'Santuario Nezu',jp:'根津神社',a:'Nezu',k:'Santuario',t:['templo','tranqui','fotos','historia'],d:'Túnel de toriis rojos sin las multitudes de Kioto.',w:'Nezu Shrine'},
{id:'gotokuji',c:'tk',n:'Gōtoku-ji',jp:'豪徳寺',a:'Setagaya',k:'Templo',t:['templo','tranqui','fotos','kawaii'],d:'El templo de los gatitos maneki-neko: miles de figuras blancas.',w:'Gōtoku-ji'},
{id:'yushima',c:'tk',n:'Yushima Tenjin',jp:'湯島天神',a:'Ueno',k:'Santuario',t:['templo','naturaleza','tranqui','temporada'],d:'Santuario famoso por sus ciruelos.',tip:'Del 8 de febrero al 8 de marzo hacen el festival del ciruelo: te toca justo.',w:'Yushima Tenmangū'},
{id:'zojoji',c:'tk',n:'Zōjō-ji',jp:'増上寺',a:'Shiba',k:'Templo',t:['templo','fotos','historia'],d:'Templo con la Tokyo Tower de fondo, la postal perfecta.',w:'Zōjō-ji'},
{id:'hie',c:'tk',n:'Hie Jinja',jp:'日枝神社',a:'Akasaka',k:'Santuario',t:['templo','fotos','tranqui'],d:'Escalera de toriis rojos entre los rascacielos.',w:'Hie Shrine'},

// barrios y calles
{id:'shibuya',c:'tk',n:'Cruce de Shibuya',jp:'渋谷スクランブル交差点',a:'Shibuya',k:'Barrio',t:['iconico','noche','fotos','compras'],d:'El cruce más famoso del mundo. Mejor de noche y con lluvia.',w:'Shibuya Crossing'},
{id:'shimokita',c:'tk',n:'Shimokitazawa',jp:'下北沢',a:'Setagaya',k:'Barrio',t:['vintage','musica','moda','cafe','vivo','tranqui'],d:'Barrio de ropa usada, disquerías, cafés y live houses chiquitas.',w:'Shimokitazawa'},
{id:'koenji',c:'tk',n:'Kōenji',jp:'高円寺',a:'Suginami',k:'Barrio',t:['vintage','musica','moda','bar','vivo','underground'],d:'El barrio punk de Tokio: vintage barato, bares mínimos y escena under.',w:'Kōenji'},
{id:'takeshita',c:'tk',n:'Takeshita-dōri',jp:'竹下通り',a:'Harajuku',k:'Barrio',t:['kawaii','moda','dulce','fotos'],d:'La calle kawaii: crepes, ropa estridente y mucha gente.',w:'Takeshita Street'},
{id:'cat',g:'Cat Street Harajuku',c:'tk',n:'Cat Street',jp:'キャットストリート',a:'Ura-Harajuku',k:'Barrio',t:['streetwear','moda','compras','tranqui'],d:'Calle peatonal de tiendas de streetwear entre Harajuku y Shibuya.'},
{id:'goldengai',c:'tk',n:'Golden Gai',jp:'ゴールデン街',a:'Shinjuku',k:'Bares',t:['bar','noche','underground','musica'],d:'Seis callejones con más de 200 bares de seis asientos.',tip:'Muchos cobran entrada (cover); fijate el cartel en la puerta.',w:'Golden Gai'},
{id:'omoide',c:'tk',n:'Omoide Yokochō',jp:'思い出横丁',a:'Shinjuku',k:'Comida',t:['comida','noche','bar','fotos'],d:'Callejón de humo de yakitori pegado a la estación de Shinjuku.',w:'Omoide Yokochō'},
{id:'nonbei',g:'Nonbei Yokocho Shibuya',c:'tk',n:'Nonbei Yokochō',jp:'のんべい横丁',a:'Shibuya',k:'Bares',t:['bar','noche','tranqui'],d:'Callejón de bares diminutos al lado de las vías de Shibuya.'},
{id:'nakameguro',c:'tk',n:'Naka-Meguro',jp:'中目黒',a:'Meguro',k:'Barrio',t:['cafe','moda','tranqui','diseño'],d:'Canal con cafés, tiendas de diseño y marcas de culto.',w:'Nakameguro'},
{id:'daikanyama',c:'tk',n:'Daikanyama',jp:'代官山',a:'Shibuya',k:'Barrio',t:['moda','diseño','cafe','tranqui'],d:'Barrio elegante y relajado, con tiendas de autor y la librería T-Site.',w:'Daikanyama'},
{id:'akiba',c:'tk',n:'Akihabara',jp:'秋葉原',a:'Chiyoda',k:'Barrio',t:['anime','gaming','tecnologia','compras','noche'],d:'Electrónica, anime, arcades y retro gaming en cada piso.',w:'Akihabara'},
{id:'nakano',c:'tk',n:'Nakano Broadway',jp:'中野ブロードウェイ',a:'Nakano',k:'Shopping',t:['anime','vintage','coleccion','underground'],d:'Shopping viejo lleno de tiendas de coleccionables, juguetes y rarezas.',w:'Nakano Broadway'},
{id:'kichijoji',c:'tk',n:'Kichijōji',jp:'吉祥寺',a:'Musashino',k:'Barrio',t:['cafe','vintage','naturaleza','tranqui','comida'],d:'Barrio con parque, callejones de bares y tiendas chiquitas.',w:'Kichijōji'},
{id:'yanaka',g:'Yanaka Ginza',c:'tk',n:'Yanaka',jp:'谷中',a:'Taitō',k:'Barrio',t:['historia','tranqui','artesania','fotos'],d:'El Tokio viejo: casas bajas, gatos y calles comerciales de antes.',w:'Yanaka, Tokyo'},
{id:'kappabashi',c:'tk',n:'Kappabashi',jp:'かっぱ橋道具街',a:'Asakusa',k:'Compras',t:['artesania','compras','comida','diseño'],d:'La calle de los utensilios de cocina: cuchillos, cerámica y comida de plástico.',w:'Kappabashi-dōri'},
{id:'ginza',c:'tk',n:'Ginza',jp:'銀座',a:'Chūō',k:'Barrio',t:['moda','compras','lujo','arquitectura'],d:'Las grandes marcas, los grandes almacenes y la arquitectura más cuidada.',w:'Ginza'},
{id:'kabukicho',c:'tk',n:'Kabukichō',jp:'歌舞伎町',a:'Shinjuku',k:'Barrio',t:['noche','fotos','iconico','club'],d:'Neón total. Con la cabeza de Godzilla asomada sobre un hotel.',w:'Kabukichō'},
{id:'odaiba',c:'tk',n:'Odaiba',jp:'お台場',a:'Bahía de Tokio',k:'Barrio',t:['vista','anime','compras','tecnologia'],d:'Isla artificial con el Gundam gigante, shoppings y vista a la bahía.',w:'Odaiba'},
{id:'tsukishima',g:'Tsukishima Monja Street',c:'tk',n:'Monja Street',jp:'月島もんじゃストリート',a:'Tsukishima',k:'Comida',t:['comida','tranqui','local'],d:'Una calle entera de monjayaki, la versión tokiota del okonomiyaki.',w:'Tsukishima'},

// miradores
{id:'shibuyasky',g:'Shibuya Sky',c:'tk',n:'Shibuya Sky',jp:'渋谷スカイ',a:'Shibuya',k:'Mirador',t:['vista','fotos','iconico','noche'],d:'Terraza abierta en la azotea, arriba del cruce.',tip:'Reservá el horario del atardecer con días de anticipación.',w:'Shibuya Scramble Square'},
{id:'skytree',c:'tk',n:'Tokyo Skytree',jp:'東京スカイツリー',a:'Oshiage',k:'Mirador',t:['vista','iconico','fotos'],d:'La torre más alta de Japón; en días claros se ve el Fuji.',w:'Tokyo Skytree'},
{id:'tower',c:'tk',n:'Tokyo Tower',jp:'東京タワー',a:'Minato',k:'Mirador',t:['vista','iconico','fotos','historia'],d:'La torre roja y blanca de 1958. Mejor verla desde abajo de noche.',w:'Tokyo Tower'},
{id:'tocho',g:'Tokyo Metropolitan Government Building observatory',c:'tk',n:'Mirador del Gobierno',jp:'東京都庁展望室',a:'Shinjuku',k:'Mirador',t:['vista','gratis','fotos'],d:'Vista de 360° de Tokio, gratis.',w:'Tokyo Metropolitan Government Building'},

// museos y arte
{id:'planets',c:'tk',n:'teamLab Planets',jp:'チームラボプラネッツ',a:'Toyosu',k:'Arte',t:['arte','inmersivo','fotos','tecnologia'],d:'Arte digital inmersivo: caminás descalzo por agua y espejos.',tip:'Entradas con fecha, se agotan.',w:'TeamLab Planets'},
{id:'borderless',c:'tk',n:'teamLab Borderless',jp:'チームラボボーダレス',a:'Azabudai Hills',k:'Arte',t:['arte','inmersivo','fotos','tecnologia'],d:'Salas de luz y proyecciones que se mezclan entre sí.',tip:'Entradas con fecha.',w:'TeamLab Borderless'},
{id:'mori',c:'tk',n:'Mori Art Museum',jp:'森美術館',a:'Roppongi Hills',k:'Museo',t:['arte','vista','diseño'],d:'Arte contemporáneo en el piso 53, con mirador incluido.',w:'Mori Art Museum'},
{id:'ghibli',c:'tk',n:'Museo Ghibli',jp:'三鷹の森ジブリ美術館',a:'Mitaka',k:'Museo',t:['anime','arte','kawaii'],d:'El museo de Miyazaki: animación, bocetos y un gato-bus.',tip:'Las entradas salen el 10 del mes anterior y vuelan.',w:'Ghibli Museum'},
{id:'tnm',c:'tk',n:'Museo Nacional de Tokio',jp:'東京国立博物館',a:'Ueno',k:'Museo',t:['historia','arte','tranqui'],d:'La colección más grande de arte japonés: samuráis, ukiyo-e, cerámica.',w:'Tokyo National Museum'},
{id:'2121',c:'tk',n:'21_21 Design Sight',jp:'21_21 デザインサイト',a:'Roppongi',k:'Museo',t:['diseño','arte','arquitectura'],d:'Museo de diseño de Issey Miyake y Tadao Ando.',w:'21 21 Design Sight'},
{id:'nact',c:'tk',n:'National Art Center',jp:'国立新美術館',a:'Roppongi',k:'Museo',t:['arte','arquitectura'],d:'Edificio ondulado de Kurokawa con muestras temporales enormes.',w:'National Art Center, Tokyo'},
{id:'hokusai',c:'tk',n:'Museo Sumida Hokusai',jp:'すみだ北斎美術館',a:'Ryōgoku',k:'Museo',t:['arte','historia','diseño'],d:'El de la Gran Ola, en un edificio de Kazuyo Sejima.',w:'Sumida Hokusai Museum'},
{id:'nezumus',c:'tk',n:'Nezu Museum',jp:'根津美術館',a:'Aoyama',k:'Museo',t:['arte','naturaleza','arquitectura','tranqui'],d:'Arte asiático antiguo y un jardín escondido en pleno Aoyama.',w:'Nezu Museum'},
{id:'taro',c:'tk',n:'Museo Tarō Okamoto',jp:'岡本太郎記念館',a:'Aoyama',k:'Museo',t:['arte','diseño','underground'],d:'La casa-taller del artista más loco de Japón.',w:'Taro Okamoto Memorial Museum'},
{id:'miraikan',c:'tk',n:'Miraikan',jp:'日本科学未来館',a:'Odaiba',k:'Museo',t:['tecnologia','ciencia'],d:'Museo de ciencia y futuro, con robots y el globo gigante.',w:'Miraikan'},

// discos
{id:'towerrec',g:'Tower Records Shibuya',c:'tk',n:'Tower Records Shibuya',jp:'タワーレコード渋谷店',a:'Shibuya',k:'Disquería',t:['musica','vinilo','iconico','compras'],d:'Nueve pisos de música. Sigue siendo la meca del CD y el vinilo.',w:'Tower Records Japan'},
{id:'diskunion',c:'tk',n:'Disk Union Shinjuku',jp:'ディスクユニオン新宿',a:'Shinjuku',k:'Disquería',t:['musica','vinilo','coleccion','underground'],d:'Varias tiendas en pocas cuadras, cada una de un género.',q:'Disk Union Shinjuku'},
{id:'manhattan',c:'tk',n:'Manhattan Records',jp:'マンハッタンレコード',a:'Shibuya (Udagawa)',k:'Disquería',t:['musica','vinilo','hiphop','underground'],d:'La disquería de hip-hop y R&B de Shibuya desde 1980.',q:'Manhattan Records Shibuya'},
{id:'hmv',c:'tk',n:'HMV record shop Shibuya',jp:'HMV record shop 渋谷',a:'Shibuya',k:'Disquería',t:['musica','vinilo','coleccion'],d:'Solo vinilo y usados: city pop, jazz, soul, hip-hop.',q:'HMV record shop Shibuya'},
{id:'jetsettk',c:'tk',n:'JET SET Shimokitazawa',jp:'ジェットセット下北沢',a:'Shimokitazawa',k:'Disquería',t:['musica','vinilo','electronica'],d:'Electrónica, indie y reediciones japonesas.',q:'Jet Set records Shimokitazawa'},
{id:'biglove',c:'tk',n:'Big Love Records',jp:'ビッグラブレコーズ',a:'Harajuku',k:'Disquería',t:['musica','vinilo','underground','bar'],d:'Disquería indie chiquita con barra; muy de la escena local.',q:'Big Love Records Harajuku'},
{id:'dubstore',c:'tk',n:'Dub Store Records',jp:'ダブストアレコード',a:'Nishi-Shinjuku',k:'Disquería',t:['musica','vinilo','coleccion'],d:'Reggae y dub en vinilo, tienda de culto.',q:'Dub Store Records Tokyo'},

{id:'roland',c:'tk',n:'Roland Store Tokyo',jp:'ローランドストア トウキョウ',a:'Ura-Harajuku',k:'Instrumentos',t:['musica','gear','sintes','produccion','hiphop'],d:'El local de Roland: probás TR, SP y sintes en salas armadas como estudio.',q:'Roland Store Tokyo Harajuku'},
{id:'lighthouse',c:'tk',n:'Lighthouse Records',jp:'ライトハウスレコーズ',a:'Ochanomizu',k:'Disquería',t:['musica','vinilo','electronica','coleccion'],d:'House, disco y soul en vinilo, pegada a la calle de las guitarras.',q:'Lighthouse Records Tokyo'},
{id:'duclub',c:'tk',n:'Disk Union Club Music Shop',jp:'ディスクユニオン渋谷クラブミュージックショップ',a:'Shibuya',k:'Disquería',t:['musica','vinilo','hiphop','electronica','produccion'],d:'Hip-hop, R&B y electrónica en vinilo; ideal para samplear.',q:'Disk Union Shibuya club music shop'},
{id:'ella',c:'tk',n:'Ella Records',jp:'エラレコード',a:'Hatagaya / Yoyogi-Uehara',k:'Disquería',t:['musica','vinilo','coleccion','hiphop','underground'],d:'Disquería de digger: soul, jazz y groove japonés.',q:'Ella Records Tokyo'},
{id:'umstore',c:'tk',n:'Universal Music Store',jp:'ユニバーサル ミュージック ストア 原宿',a:'Harajuku',k:'Tienda',t:['musica','streetwear','moda'],d:'Cuatro pisos de merch y colaboraciones de artistas que cambian todo el tiempo.',q:'Universal Music Store Harajuku'},
{id:'circus',c:'tk',n:'Circus Tokyo',jp:'サーカス東京',a:'Shibuya',k:'Club',t:['club','electronica','trap','noche','underground'],d:'Sótano chico con bass, trap y electrónica; fechas internacionales casi todas las semanas.',q:'Circus Tokyo club Shibuya'},
{id:'midnighteast',c:'tk',n:'Midnight East',jp:'ミッドナイトイースト',a:'Shibuya (Dōgenzaka)',k:'Club',t:['club','hiphop','noche'],d:'Club de Dōgenzaka con noches de hip-hop y breaks.',q:'Midnight East Shibuya'},
{id:'ginzamusic',c:'tk',n:'Ginza Music Bar',jp:'銀座ミュージックバー',a:'Ginza',k:'Bar',t:['musica','vinilo','bar','tranqui'],d:'Listening bar de Shinichi Osawa: 3.000 vinilos sonando en parlantes Tannoy.',q:'Ginza Music Bar'},
{id:'kinji',c:'tk',n:'Kinji Harajuku',jp:'キンジ 原宿店',a:'Harajuku',k:'Ropa',t:['vintage','moda','barato'],d:'Sótano gigante de ropa usada barata; también comprás y canjeás.',q:'Kinji Harajuku'},
{id:'nadiff',c:'tk',n:'NADiff a/p/a/r/t',jp:'ナディッフ アパート',a:'Ebisu',k:'Arte',t:['arte','diseño','underground','tranqui'],d:'Librería de arte con zines, fotolibros y galerías en los pisos de arriba.',q:'NADiff apart Ebisu'},
{id:'bankrobber',c:'tk',n:'Bankrobber LABO',jp:'バンクロバーラボ',a:'Shibuya (Udagawa)',k:'Arte',t:['arte','underground','streetwear'],d:'Galería chiquita de arte urbano y stickers adentro de HMV record shop.',q:'Bankrobber LABO Shibuya'},

// gear y estudios
{id:'ochanomizu',g:'Ochanomizu guitar shops',c:'tk',n:'Calle de las guitarras',jp:'御茶ノ水楽器街',a:'Ochanomizu',k:'Instrumentos',t:['musica','gear','compras'],d:'Decenas de tiendas de instrumentos sobre la misma avenida.',w:'Ochanomizu'},
{id:'fiveg',c:'tk',n:'Five G Music Technology',jp:'ファイブジー',a:'Harajuku',k:'Instrumentos',t:['musica','gear','sintes','electronica'],d:'Sintes y modulares, para probar todo.',q:'Five G music technology Harajuku'},
{id:'rockon',c:'tk',n:'Rock oN Company',jp:'ロックオン・カンパニー',a:'Shibuya',k:'Instrumentos',t:['musica','gear','produccion'],d:'Audio pro y producción: interfaces, monitores, controladores.',q:'Rock oN Company Shibuya'},
{id:'hardoff',c:'tk',n:'Hard Off',jp:'ハードオフ',a:'Varias sucursales',k:'Instrumentos',t:['musica','gear','vintage','coleccion'],d:'Cadena de usados: sintes viejos y pedales a precios raros.',tip:'Buscá el cajón de "junk" (ジャンク).',q:'Hard Off Japan store'},
{id:'yodobashi',g:'Yodobashi Akiba',c:'tk',n:'Yodobashi Akiba',jp:'ヨドバシAkiba',a:'Akihabara',k:'Tienda',t:['tecnologia','gear','compras'],d:'Electrónica en nueve pisos: auriculares, cámaras, audio.',w:'Yodobashi Camera'},
{id:'noah',c:'tk',n:'Studio Noah',jp:'スタジオノア',a:'Shimokitazawa, Ebisu y otras',k:'Estudio',t:['musica','produccion','estudio'],d:'Salas de ensayo y grabación por hora; sirven para una sesión con los chicos.',q:'Studio Noah Tokyo'},

// venues y clubes
{id:'liquidroom',c:'tk',n:'LIQUIDROOM',jp:'リキッドルーム',a:'Ebisu',k:'Venue',t:['musica','vivo','club'],d:'Venue mítico para recitales y fiestas.',w:'Liquidroom'},
{id:'www',c:'tk',n:'WWW / WWW X',jp:'WWW',a:'Shibuya',k:'Venue',t:['musica','vivo','underground'],d:'Live house en un ex cine, con fechas de artistas nuevos.',q:'WWW Shibuya live house'},
{id:'oeast',c:'tk',n:'Spotify O-EAST',jp:'Spotify O-EAST',a:'Shibuya (Dōgenzaka)',k:'Venue',t:['musica','vivo','hiphop'],d:'Venue grande de Dōgenzaka, mucho hip-hop y rock.',q:'O-East Shibuya'},
{id:'quattro',c:'tk',n:'Club Quattro',jp:'渋谷クラブクアトロ',a:'Shibuya',k:'Venue',t:['musica','vivo'],d:'Sala chica e histórica arriba de un shopping.',q:'Shibuya Club Quattro'},
{id:'womb',g:'WOMB Shibuya',c:'tk',n:'WOMB',jp:'ウーム',a:'Shibuya',k:'Club',t:['club','electronica','noche'],d:'Club de techno y house, con su bola de espejos gigante.',w:'Womb (nightclub)'},
{id:'harlem',c:'tk',n:'Harlem',jp:'ハーレム',a:'Shibuya (Maruyamachō)',k:'Club',t:['club','hiphop','trap','noche'],d:'El club de hip-hop clásico de Shibuya; martes, viernes y sábados.',q:'Harlem club Shibuya'},
{id:'zerotokyo',c:'tk',n:'Zerotokyo',jp:'ゼロトウキョウ',a:'Kabukichō',k:'Club',t:['club','noche','electronica','tecnologia'],d:'Club nuevo dentro de la Tokyu Kabukicho Tower.',q:'Zerotokyo Kabukicho'},
{id:'bluenote',c:'tk',n:'Blue Note Tokyo',jp:'ブルーノート東京',a:'Aoyama',k:'Venue',t:['musica','vivo','jazz'],d:'Jazz y soul de primera línea, cena incluida.',w:'Blue Note Tokyo'},
{id:'budokan',c:'tk',n:'Nippon Budōkan',jp:'日本武道館',a:'Kudanshita',k:'Venue',t:['musica','vivo','historia','iconico'],d:'El estadio donde tocaron los Beatles; fijate quién toca en esa semana.',w:'Nippon Budokan'},
{id:'jbs',c:'tk',n:'JBS',jp:'JBS',a:'Shibuya (Dōgenzaka)',k:'Bar',t:['musica','vinilo','bar','jazz','tranqui'],d:'Listening bar: miles de vinilos de jazz, blues y soul detrás de la barra.',tip:'Confirmá en Maps que siga abierto antes de ir.',q:'JBS bar Shibuya'},
{id:'martha',c:'tk',n:'Bar Martha',jp:'バー・マーサ',a:'Ebisu',k:'Bar',t:['musica','vinilo','bar','tranqui'],d:'Listening bar en penumbra con un equipo de audio impresionante.',q:'Bar Martha Ebisu'},
{id:'karaokekan',c:'tk',n:'Karaoke Kan Shibuya',jp:'カラオケ館 渋谷',a:'Shibuya',k:'Karaoke',t:['musica','noche','grupo'],d:'Karaoke con salas privadas, ideal para ir los seis.',q:'Karaoke Kan Shibuya'},

// ropa y moda
{id:'dsm',c:'tk',n:'Dover Street Market Ginza',jp:'ドーバー ストリート マーケット ギンザ',a:'Ginza',k:'Ropa',t:['moda','diseño','lujo','arte'],d:'Siete pisos de Comme des Garçons y marcas de autor, montados como muestra.',q:'Dover Street Market Ginza'},
{id:'cdg',c:'tk',n:'Comme des Garçons Aoyama',jp:'コム デ ギャルソン 青山店',a:'Aoyama',k:'Ropa',t:['moda','diseño','arquitectura'],d:'La tienda madre de Rei Kawakubo.',q:'Comme des Garcons Aoyama store'},
{id:'ragtag',c:'tk',n:'RAGTAG Harajuku',jp:'ラグタグ原宿',a:'Harajuku',k:'Ropa',t:['moda','vintage','streetwear'],d:'Usados de diseñador japonés: Undercover, Sacai, Yohji.',q:'Ragtag Harajuku'},
{id:'kindal',c:'tk',n:'Kindal',jp:'カインドオル',a:'Harajuku',k:'Ropa',t:['moda','vintage','streetwear'],d:'Reventa de diseñadores japoneses a buen precio.',q:'Kindal Harajuku'},
{id:'flamingo',c:'tk',n:'Flamingo',jp:'フラミンゴ',a:'Shimokitazawa',k:'Ropa',t:['vintage','moda'],d:'Vintage americano, la tienda del flamenco rosa.',q:'Flamingo vintage Shimokitazawa'},
{id:'nyjoe',c:'tk',n:'New York Joe Exchange',jp:'ニューヨークジョー',a:'Shimokitazawa',k:'Ropa',t:['vintage','moda','barato'],d:'Ropa usada en un ex baño público; también hacen trueque.',q:'New York Joe Exchange Shimokitazawa'},
{id:'kitakore',c:'tk',n:'Kitakore Building',jp:'キタコレビル',a:'Kōenji',k:'Ropa',t:['vintage','moda','underground','arte'],d:'Edificio destartalado de tiendas de diseño under y ropa intervenida.',q:'Kitakore building Koenji'},
{id:'bape',c:'tk',n:'BAPE Store Harajuku',jp:'ア ベイシング エイプ',a:'Harajuku',k:'Ropa',t:['streetwear','moda','hiphop'],d:'La marca de Nigo, ícono del hip-hop japonés.',q:'Bape store Harajuku'},
{id:'humanmade',c:'tk',n:'Human Made',jp:'ヒューマンメイド',a:'Harajuku',k:'Ropa',t:['streetwear','moda','diseño'],d:'La marca actual de Nigo, con los corazones y patos.',q:'Human Made store Harajuku'},
{id:'wackomaria',c:'tk',n:'Paradise Tokyo (Wacko Maria)',jp:'パラダイストーキョー',a:'Naka-Meguro / Ikejiri-Ōhashi',k:'Ropa',t:['streetwear','moda','musica'],d:'La tienda de Wacko Maria, marca muy ligada a la música.',q:'Wacko Maria Paradise Tokyo'},
{id:'beamsjp',c:'tk',n:'BEAMS JAPAN',jp:'ビームス ジャパン',a:'Shinjuku',k:'Ropa',t:['moda','artesania','diseño','compras'],d:'Seis pisos de lo mejor del diseño y la ropa japonesa.',q:'Beams Japan Shinjuku'},
{id:'kapital',c:'tk',n:'Kapital Ebisu',jp:'キャピタル 恵比寿',a:'Ebisu',k:'Ropa',t:['moda','artesania','vintage'],d:'Denim y patchwork de Okayama, con mucha onda artesanal.',q:'Kapital Ebisu store'},
{id:'2ndstreet',c:'tk',n:'2nd Street',jp:'セカンドストリート',a:'Varias sucursales',k:'Ropa',t:['vintage','moda','barato','streetwear'],d:'Cadena de usados: a veces aparecen joyas de marca a precio regalado.',q:'2nd Street store Japan'},
{id:'laforet',g:'Laforet Harajuku',c:'tk',n:'Laforet Harajuku',jp:'ラフォーレ原宿',a:'Harajuku',k:'Shopping',t:['moda','kawaii','diseño'],d:'El shopping de la moda joven y rara de Harajuku.',w:'Laforet'},

// shoppings y tiendas
{id:'parco',c:'tk',n:'Shibuya PARCO',jp:'渋谷パルコ',a:'Shibuya',k:'Shopping',t:['anime','gaming','moda','compras'],d:'Nintendo Tokyo, Pokémon Center, Jump Shop y moda en un mismo edificio.',q:'Shibuya Parco'},
{id:'miyashita',c:'tk',n:'Miyashita Park',jp:'ミヤシタパーク',a:'Shibuya',k:'Shopping',t:['moda','streetwear','comida','punto'],d:'Parque en la terraza, tiendas abajo y un yokochō de comida.',q:'Miyashita Park Shibuya'},
{id:'109',c:'tk',n:'Shibuya 109',jp:'渋谷109',a:'Shibuya',k:'Shopping',t:['moda','kawaii','iconico'],d:'La torre de la moda gal, pura cultura pop.',w:'Shibuya 109'},
{id:'ginzasix',c:'tk',n:'Ginza Six',jp:'ギンザ シックス',a:'Ginza',k:'Shopping',t:['moda','arte','lujo','diseño'],d:'Shopping de lujo con instalaciones de arte gigantes y terraza.',w:'Ginza Six'},
{id:'donki',g:'MEGA Don Quijote Shibuya',c:'tk',n:'MEGA Don Quijote',jp:'MEGAドン・キホーテ渋谷本店',a:'Shibuya',k:'Tienda',t:['compras','noche','barato'],d:'Caos total abierto 24 h: de snacks a disfraces.',w:'Don Quijote (store)'},
{id:'itoya',c:'tk',n:'Itoya',jp:'伊東屋',a:'Ginza',k:'Tienda',t:['diseño','arte','compras'],d:'Doce pisos de papelería: cuadernos, lapiceras y tintas.',q:'Itoya Ginza'},
{id:'loft',c:'tk',n:'Loft Shibuya',jp:'渋谷ロフト',a:'Shibuya',k:'Tienda',t:['diseño','compras','kawaii'],d:'Todo lo lindo y útil: papelería, cosmética, gadgets.',q:'Loft Shibuya store'},
{id:'tsite',c:'tk',n:'Daikanyama T-Site',jp:'代官山 蔦屋書店',a:'Daikanyama',k:'Tienda',t:['diseño','arte','musica','cafe','tranqui'],d:'Librería hermosa con sección de música y café.',w:'Daikanyama T-Site'},
{id:'mandarake',g:'Mandarake Nakano',c:'tk',n:'Mandarake',jp:'まんだらけ',a:'Nakano / Akihabara',k:'Tienda',t:['anime','coleccion','vintage'],d:'Manga y juguetes usados, de lo barato a lo carísimo.',w:'Mandarake'},
{id:'superpotato',c:'tk',n:'Super Potato',jp:'スーパーポテト',a:'Akihabara',k:'Tienda',t:['gaming','vintage','coleccion'],d:'Retro gaming de culto, con arcade arriba.',q:'Super Potato Akihabara'},
{id:'pokemon',g:'Pokémon Center Mega Tokyo',c:'tk',n:'Pokémon Center Mega Tokyo',jp:'ポケモンセンターメガトウキョー',a:'Ikebukuro',k:'Tienda',t:['anime','kawaii','gaming'],d:'La Pokémon Center más grande, en Sunshine City.',w:'Pokémon Center'},
{id:'gundam',c:'tk',n:'Gundam gigante',jp:'実物大ユニコーンガンダム',a:'Odaiba',k:'Punto de encuentro',t:['anime','fotos','gratis'],d:'Un Gundam de casi 20 m que se transforma de noche.',q:'Unicorn Gundam statue Odaiba'},

// comida y cafés
{id:'tsukiji',g:'Tsukiji Outer Market',c:'tk',n:'Mercado de Tsukiji',jp:'築地場外市場',a:'Tsukiji',k:'Mercado',t:['comida','sushi','mercado'],d:'Puestos de comida callejera y sushi de mañana.',tip:'Andá temprano; a la tarde cierra casi todo.',w:'Tsukiji fish market'},
{id:'ameyoko',c:'tk',n:'Ameyoko',jp:'アメ横',a:'Ueno',k:'Mercado',t:['comida','mercado','barato','noche'],d:'Mercado ruidoso bajo las vías: comida, ropa y bares de pie.',w:'Ameya-Yokochō'},
{id:'ramenst',c:'tk',n:'Tokyo Ramen Street',jp:'東京ラーメンストリート',a:'Estación de Tokio',k:'Comida',t:['comida','ramen'],d:'Ocho ramenerías famosas en el subsuelo de la estación.',q:'Tokyo Ramen Street'},
{id:'fuunji',c:'tk',n:'Fūunji',jp:'風雲児',a:'Shinjuku',k:'Restaurante',t:['comida','ramen','local'],d:'Tsukemen espeso de pollo y pescado; hay fila pero vale.',q:'Fuunji tsukemen'},
{id:'afuri',c:'tk',n:'AFURI',jp:'阿夫利',a:'Ebisu',k:'Restaurante',t:['comida','ramen'],d:'Ramen liviano de yuzu.',q:'Afuri ramen Ebisu'},
{id:'uobei',c:'tk',n:'Uobei',jp:'魚べい',a:'Shibuya',k:'Restaurante',t:['comida','sushi','barato','tecnologia'],d:'Sushi que llega por un riel exprés al pedirlo en una tablet.',tip:'Confirmá en Maps que siga abierto antes de ir.',q:'Uobei sushi Shibuya'},
{id:'depachika',g:'Isetan Shinjuku',c:'tk',n:'Depachika de Isetan',jp:'伊勢丹 デパ地下',a:'Shinjuku',k:'Comida',t:['comida','dulce','lujo'],d:'El subsuelo de comida de un gran almacén: postres y bentos de lujo.',w:'Isetan'},
{id:'harmonica',c:'tk',n:'Harmonica Yokochō',jp:'ハモニカ横丁',a:'Kichijōji',k:'Bares',t:['bar','comida','noche','local'],d:'Callejones de bares y puestos frente a la estación.',q:'Harmonica Yokocho Kichijoji'},
{id:'sabouru',c:'tk',n:'Sabōru',jp:'さぼうる',a:'Jimbōchō',k:'Café',t:['cafe','historia','tranqui'],d:'Kissaten de 1955, de madera y luces bajas, en el barrio de librerías.',q:'Saboru coffee Jimbocho'},
{id:'fuglen',c:'tk',n:'Fuglen Tokyo',jp:'フグレン',a:'Tomigaya',k:'Café',t:['cafe','diseño','bar','tranqui'],d:'Café noruego de día, bar de cócteles de noche.',q:'Fuglen Tokyo'},
{id:'bluebottle',c:'tk',n:'Blue Bottle Kiyosumi',jp:'ブルーボトルコーヒー清澄白河',a:'Kiyosumi-Shirakawa',k:'Café',t:['cafe','diseño','tranqui'],d:'El primer Blue Bottle de Japón, en un ex depósito.',q:'Blue Bottle Coffee Kiyosumi'},

// parques
{id:'gyoen',c:'tk',n:'Shinjuku Gyoen',jp:'新宿御苑',a:'Shinjuku',k:'Parque',t:['naturaleza','tranqui','fotos'],d:'Jardín enorme entre rascacielos; en febrero florecen ciruelos y los primeros cerezos.',w:'Shinjuku Gyo-en'},
{id:'yoyogi',c:'tk',n:'Parque Yoyogi',jp:'代々木公園',a:'Harajuku',k:'Parque',t:['naturaleza','musica','tranqui','punto'],d:'Los domingos hay bandas, bailarines y rockabillies.',w:'Yoyogi Park'},
{id:'inokashira',c:'tk',n:'Parque Inokashira',jp:'井の頭公園',a:'Kichijōji',k:'Parque',t:['naturaleza','tranqui','musica'],d:'Laguna con botes y músicos callejeros.',w:'Inokashira Park'},
{id:'hamarikyu',c:'tk',n:'Hama-rikyū',jp:'浜離宮恩賜庭園',a:'Shiodome',k:'Parque',t:['naturaleza','tranqui','historia'],d:'Jardín clásico con casa de té en el agua y rascacielos atrás.',w:'Hama Rikyu Gardens'},
{id:'hachiko',g:'Hachiko Statue',c:'tk',n:'Estatua de Hachikō',jp:'ハチ公像',a:'Shibuya',k:'Punto de encuentro',t:['punto','iconico','gratis'],d:'El punto de encuentro clásico de Shibuya.',w:'Hachikō'},

// excursiones
{id:'takao',c:'tk',n:'Monte Takao',jp:'高尾山',a:'1 h de Shinjuku',k:'Excursión',t:['naturaleza','templo','vista','excursion'],d:'Montaña con templo y vista al Fuji, a una hora de tren.',w:'Mount Takao'},
{id:'kamakura',c:'tk',n:'Gran Buda de Kamakura',jp:'鎌倉大仏',a:'Kamakura (1 h)',k:'Excursión',t:['templo','historia','excursion','fotos'],d:'Buda de bronce de 13 m en un pueblo junto al mar.',w:'Kōtoku-in'},

/* ===================== KIOTO ===================== */
// templos y santuarios
{id:'fushimi',c:'ky',n:'Fushimi Inari',jp:'伏見稲荷大社',a:'Fushimi',k:'Santuario',t:['templo','iconico','fotos','naturaleza'],d:'Miles de toriis naranjas subiendo la montaña.',tip:'Andá muy temprano o de noche; arriba hay mucha menos gente.',w:'Fushimi Inari-taisha'},
{id:'kiyomizu',c:'ky',n:'Kiyomizu-dera',jp:'清水寺',a:'Higashiyama',k:'Templo',t:['templo','iconico','vista','historia'],d:'El templo del balcón de madera sobre la ladera.',w:'Kiyomizu-dera'},
{id:'kinkaku',c:'ky',n:'Kinkaku-ji',jp:'金閣寺',a:'Kita',k:'Templo',t:['templo','iconico','fotos'],d:'El pabellón dorado reflejado en el estanque.',w:'Kinkaku-ji'},
{id:'ginkaku',c:'ky',n:'Ginkaku-ji',jp:'銀閣寺',a:'Sakyō',k:'Templo',t:['templo','tranqui','naturaleza','diseño'],d:'El pabellón de plata y su jardín de arena rastrillada.',w:'Ginkaku-ji'},
{id:'tetsugaku',c:'ky',n:'Camino del Filósofo',jp:'哲学の道',a:'Sakyō',k:'Paseo',t:['naturaleza','tranqui','fotos'],d:'Caminata de 2 km junto a un canal, entre templos.',w:"Philosopher's Walk"},
{id:'ryoanji',c:'ky',n:'Ryōan-ji',jp:'龍安寺',a:'Kita',k:'Templo',t:['templo','tranqui','diseño','arte'],d:'El jardín zen de las quince piedras.',w:'Ryōan-ji'},
{id:'sanjusangendo',c:'ky',n:'Sanjūsangen-dō',jp:'三十三間堂',a:'Higashiyama',k:'Templo',t:['templo','historia','arte'],d:'Mil estatuas doradas de Kannon en fila.',w:'Sanjūsangen-dō'},
{id:'nanzenji',c:'ky',n:'Nanzen-ji',jp:'南禅寺',a:'Sakyō',k:'Templo',t:['templo','arquitectura','fotos','tranqui'],d:'Templo zen con un acueducto de ladrillo atravesándolo.',w:'Nanzen-ji'},
{id:'tofukuji',c:'ky',n:'Tōfuku-ji',jp:'東福寺',a:'Higashiyama',k:'Templo',t:['templo','diseño','tranqui'],d:'Jardines zen modernos con damero de musgo.',w:'Tōfuku-ji'},
{id:'kitano',c:'ky',n:'Kitano Tenmangū',jp:'北野天満宮',a:'Kamigyō',k:'Santuario',t:['templo','naturaleza','temporada','mercado'],d:'El santuario de los ciruelos.',tip:'El 25 de febrero hacen el festival del ciruelo, con ceremonia de té de las geikos.',w:'Kitano Tenmangū'},
{id:'yasaka',c:'ky',n:'Yasaka Jinja',jp:'八坂神社',a:'Gion',k:'Santuario',t:['templo','noche','fotos'],d:'Santuario de faroles al final de la avenida de Gion.',w:'Yasaka Shrine'},
{id:'shimogamo',c:'ky',n:'Shimogamo Jinja',jp:'下鴨神社',a:'Sakyō',k:'Santuario',t:['templo','naturaleza','tranqui','historia'],d:'Santuario antiguo dentro de un bosque primario.',w:'Shimogamo Shrine'},
{id:'toji',c:'ky',n:'Tō-ji',jp:'東寺',a:'Minami',k:'Templo',t:['templo','mercado','historia','vintage'],d:'La pagoda de madera más alta de Japón.',tip:'El 21 de cada mes hay un mercado gigante de antigüedades.',w:'Tō-ji'},

// barrios y paseos
{id:'arashiyama',g:'Arashiyama Bamboo Grove',c:'ky',n:'Bosque de bambú',jp:'竹林の小径',a:'Arashiyama',k:'Paseo',t:['naturaleza','iconico','fotos'],d:'El camino entre bambúes altísimos.',tip:'Antes de las 8 está casi vacío.',w:'Arashiyama'},
{id:'monkey',c:'ky',n:'Monkey Park Iwatayama',jp:'岩田山モンキーパーク',a:'Arashiyama',k:'Paseo',t:['naturaleza','vista','fotos'],d:'Monos sueltos en la cima y vista a toda Kioto.',q:'Iwatayama Monkey Park'},
{id:'gion',c:'ky',n:'Gion',jp:'祇園',a:'Higashiyama',k:'Barrio',t:['historia','noche','fotos','tranqui'],d:'Casas de té de madera y, con suerte, alguna geiko.',w:'Gion'},
{id:'pontocho',c:'ky',n:'Pontochō',jp:'先斗町',a:'Nakagyō',k:'Bares',t:['bar','comida','noche','historia'],d:'Callejón angosto de restaurantes y bares junto al río.',w:'Pontochō'},
{id:'ninenzaka',g:'Ninenzaka',c:'ky',n:'Ninenzaka y Sannenzaka',jp:'二年坂・三年坂',a:'Higashiyama',k:'Paseo',t:['historia','compras','fotos','artesania'],d:'Calles empedradas en bajada, llenas de tiendas tradicionales.',w:'Sannenzaka'},
{id:'kamogawa',g:'Kamogawa Delta',c:'ky',n:'Delta del Kamogawa',jp:'鴨川デルタ',a:'Demachiyanagi',k:'Punto de encuentro',t:['naturaleza','tranqui','punto','gratis'],d:'Donde se juntan dos ríos; se cruza saltando piedras-tortuga.',q:'Kamogawa delta Demachiyanagi'},
{id:'teramachi',g:'Teramachi Kyogoku shopping street',c:'ky',n:'Teramachi y Shinkyōgoku',jp:'寺町京極・新京極',a:'Kawaramachi',k:'Compras',t:['compras','moda','vintage','anime'],d:'Galerías techadas con ropa, discos, templos escondidos y arcades.',w:'Teramachi Street'},
{id:'kyotostation',g:'Kyoto Station Building',c:'ky',n:'Estación de Kioto',jp:'京都駅ビル',a:'Shimogyō',k:'Arquitectura',t:['arquitectura','vista','gratis','punto'],d:'Edificio futurista con escalera gigante y terraza gratis.',w:'Kyoto Station'},

// museos
{id:'manga',c:'ky',n:'Museo Internacional del Manga',jp:'京都国際マンガミュージアム',a:'Karasuma',k:'Museo',t:['anime','arte'],d:'Una ex escuela con 50.000 mangas en estantes para leer, hasta en el pasto.',tip:'Cierra los miércoles.',w:'Kyoto International Manga Museum'},
{id:'railway',c:'ky',n:'Museo del Ferrocarril',jp:'京都鉄道博物館',a:'Umekōji',k:'Museo',t:['tecnologia','historia'],d:'Trenes bala y locomotoras de vapor que todavía andan.',w:'Kyoto Railway Museum'},
{id:'kyocera',c:'ky',n:'Museo Kyocera',jp:'京都市京セラ美術館',a:'Okazaki',k:'Museo',t:['arte','arquitectura'],d:'Edificio de 1933 renovado, con arte contemporáneo.',w:'Kyoto City Museum of Art'},
{id:'kawai',c:'ky',n:'Casa de Kawai Kanjirō',jp:'河井寛次郎記念館',a:'Higashiyama',k:'Museo',t:['artesania','arte','tranqui','diseño'],d:'La casa-taller de un ceramista, con su horno de leña.',q:'Kawai Kanjiro memorial house'},

// música
{id:'jetsetky',c:'ky',n:'JET SET Kyoto',jp:'ジェットセット京都',a:'Nakagyō',k:'Disquería',t:['musica','vinilo','electronica'],d:'La casa madre de JET SET.',q:'Jet Set records Kyoto'},
{id:'hachi',c:'ky',n:'Hachi Record Shop and Bar',jp:'ハチ レコードショップ アンド バー',a:'Shimogyō',k:'Bar',t:['musica','vinilo','bar','tranqui'],d:'Disquería y bar en una casa vieja; el dueño pone discos toda la noche.',q:'Hachi record shop and bar Kyoto'},
{id:'alonetoco',c:'ky',n:'100000t alonetoco',jp:'100000t アローントコ',a:'Kawaramachi-Oike',k:'Disquería',t:['musica','vinilo','underground','arte'],d:'Discos usados y libros de arte, muy curado.',q:'100000t alonetoco Kyoto'},
{id:'metro',c:'ky',n:'Club METRO',jp:'クラブメトロ',a:'Marutamachi',k:'Club',t:['club','electronica','hiphop','underground','noche'],d:'Club chico en un sótano pegado a la estación Jingū-Marutamachi; fiestas de todo tipo desde 1990.',q:'Club Metro Kyoto'},
{id:'jittoku',c:'ky',n:'Jittoku',jp:'拾得',a:'Kamigyō',k:'Venue',t:['musica','vivo','historia','tranqui'],d:'Live house de 1973 en un viejo depósito de sake, con mucho blues.',q:'Jittoku live house Kyoto'},
{id:'urbanguild',c:'ky',n:'UrBANGUILD',jp:'アバンギルド',a:'Kiyamachi',k:'Venue',t:['musica','vivo','underground','arte'],d:'Espacio experimental: noise, jazz libre, performance.',q:'Urbanguild Kyoto'},
{id:'muse',c:'ky',n:'Kyoto MUSE',jp:'京都ミューズ',a:'Shijō',k:'Venue',t:['musica','vivo'],d:'Live house mediana de bandas en el centro.',q:'Kyoto Muse live house'},

{id:'technicscafe',c:'ky',n:'Technics café KYOTO',jp:'テクニクス カフェ キョウト',a:'Shijō-Shinmachi',k:'Café',t:['cafe','musica','gear','tranqui'],d:'Café con equipo Technics de referencia y bandejas SL-1200 para escuchar.',q:'Technics cafe Kyoto'},
{id:'pinks',c:'ky',n:'Pinks',jp:'ピンクス',a:'Demachiyanagi',k:'Disquería',t:['musica','vinilo','underground'],d:'Disquería nueva (2025) de dos pibes que arrancaron vendiendo por Instagram.',q:'Pinks vinyl store Kyoto'},
{id:'acehotel',c:'ky',n:'Ace Hotel Kyoto',jp:'エースホテル京都',a:'Karasuma',k:'Venue',t:['musica','hiphop','diseño','bar','vivo'],d:'Lobby con DJ sets y shows gratis; pasaron Knxwledge y gente de Stones Throw.',q:'Ace Hotel Kyoto'},

// comida y cafés
{id:'nishiki',c:'ky',n:'Mercado Nishiki',jp:'錦市場',a:'Nakagyō',k:'Mercado',t:['comida','mercado','dulce'],d:'"La cocina de Kioto": 400 m de puestos para probar de todo.',w:'Nishiki Market'},
{id:'aritsugu',c:'ky',n:'Aritsugu',jp:'有次',a:'Nishiki',k:'Tienda',t:['artesania','compras','historia'],d:'Cuchillos artesanales desde 1560; te graban el nombre.',q:'Aritsugu knives Nishiki'},
{id:'ippodo',c:'ky',n:'Ippodo',jp:'一保堂茶舗',a:'Teramachi',k:'Tienda',t:['cafe','tranqui','artesania','historia'],d:'Casa de té de 300 años, con salón para probar matcha.',q:'Ippodo tea Kyoto'},
{id:'tsujiri',c:'ky',n:'Gion Tsujiri',jp:'祇園辻利',a:'Gion',k:'Café',t:['dulce','cafe','comida'],d:'Postres de matcha: helado, parfait, de todo.',q:'Gion Tsujiri'},
{id:'menbaka',c:'ky',n:'Menbaka Fire Ramen',jp:'めん馬鹿一代',a:'Nijō',k:'Restaurante',t:['comida','ramen','fotos'],d:'Te prenden fuego el ramen en la cara (con delantal).',q:'Menbakaichidai fire ramen'},
{id:'daiichiasahi',c:'ky',n:'Honke Daiichi-Asahi',jp:'本家第一旭',a:'Estación de Kioto',k:'Restaurante',t:['comida','ramen','local'],d:'Ramen de soja de Kioto, abierto desde temprano.',q:'Honke Daiichi Asahi ramen'},
{id:'rokuyosha',c:'ky',n:'Rokuyōsha',jp:'六曜社',a:'Kawaramachi',k:'Café',t:['cafe','historia','tranqui'],d:'Kissaten de 1950 en un sótano, con donas caseras.',q:'Rokuyosha coffee Kyoto'},
{id:'smart',c:'ky',n:'Smart Coffee',jp:'スマート珈琲店',a:'Teramachi',k:'Café',t:['cafe','historia','dulce'],d:'Café retro de 1932, famoso por su hotcake.',q:'Smart Coffee Kyoto'},
{id:'arabica',c:'ky',n:'% Arabica Arashiyama',jp:'%アラビカ 嵐山',a:'Arashiyama',k:'Café',t:['cafe','vista','diseño'],d:'El café blanco frente al río.',q:'Arabica Arashiyama'},
{id:'keibunsha',c:'ky',n:'Keibunsha Ichijōji',jp:'恵文社一乗寺店',a:'Ichijōji',k:'Tienda',t:['diseño','arte','tranqui','musica'],d:'Una de las librerías más lindas del mundo, con discos y objetos.',q:'Keibunsha Ichijoji'},

// excursiones
{id:'nara',c:'ky',n:'Parque de Nara',jp:'奈良公園',a:'Nara (45 min)',k:'Excursión',t:['naturaleza','templo','iconico','excursion','kawaii'],d:'Ciervos que se inclinan para pedirte galletas y el Buda gigante del Tōdai-ji.',w:'Nara Park'},
{id:'uji',g:'Byodo-in',c:'ky',n:'Uji y Byōdō-in',jp:'宇治・平等院',a:'Uji (25 min)',k:'Excursión',t:['templo','historia','cafe','excursion'],d:'El templo de la moneda de 10 yenes y el mejor matcha de Japón.',w:'Byōdō-in'},
{id:'dotonbori',c:'ky',n:'Dōtonbori (Osaka)',jp:'道頓堀',a:'Osaka (30 min)',k:'Excursión',t:['comida','noche','fotos','iconico','excursion'],d:'Neón, takoyaki y el cartel del Glico corriendo.',w:'Dōtonbori'},
{id:'kurama',g:'Kurama-dera',c:'ky',n:'Kurama y Kibune',jp:'鞍馬・貴船',a:'Norte de Kioto (30 min)',k:'Excursión',t:['naturaleza','templo','tranqui','excursion'],d:'Caminata de montaña entre dos santuarios del bosque.',w:'Kurama-dera'},
];
