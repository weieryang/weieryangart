// Editorial fabrication notes: observed photographs and proposed-project checks are distinct.
// Image-display or maker confirmation does not grant reproduction rights or verify specifications.
const entry = (title, standfirst, sections, brief, faq) => ({
  title, standfirst, sections: sections.map(([heading, body]) => ({ heading, body })), brief, faq,
});

export const workArticleContentA = {
  'gold-abstract-sculpture-fabrication': {
    en: entry(
      'Gold-Coloured Abstract Sculpture: Curves & Finish',
      'A workshop photograph of a gold-coloured abstract form offers a starting point for reviewing reflections, viewing angles and support requirements.',
      [
        ['Read the reflective curves', 'The photograph shows an irregular gold-coloured form with loops, projecting curves and workshop supports. Reflected lines change across its surfaces.'],
        ['Approve the finish under project lighting', 'For a new commission, compare the main viewing angles and reflected lines under the intended lighting. Agree a finish sample and the appearance views to be approved. Use the image to describe sheen and reflection, then select the surface treatment on a sample.'],
        ['Coordinate support and transport', 'Workshop supports hold the form in position while the surface is worked. Request the approved orientation, base interfaces and handling arrangement for the proposed piece. Projecting areas need a packing and access review before transport scope is agreed.'],
      ],
      ['Approved views, overall dimensions and clearly labelled units.', 'Finish reference, lighting context and the person approving appearance.', 'Proposed base, destination access and handling responsibilities.'],
      [['How can we match a gold finish to a hotel interior?', 'Place the sample beside the stone, timber or metalwork in the actual lobby light. Compare it from reception and from the main entrance, then record the chosen tone and sheen.'], ['How much space should we allow for an abstract loop in a lobby?', 'Send a floor plan or an arrival photo and the approximate height available. We can study the opening in the silhouette, reflections and clearance along the guest route.']],
    ),
    zh: entry(
      '金色抽象雕塑：曲面、反射与饰面审批',
      '从金色抽象造型的车间实拍出发，讨论曲面反射、观看角度及新项目的支承要求。',
      [
        ['观察反光曲面的变化', '照片中可见带环状结构、外伸曲面和临时支承的金色抽象造型，反射线随表面变化。'],
        ['在项目光线下确认饰面', '新委托应结合主要视角和计划中的照明，比较反射线与整体外观。约定饰面样板及需要审批的视图。金色照片提供视觉参考，不等于某种金属或表面处理的技术规格。'],
        ['协调支承和运输', '图中可见车间支承，但看不出永久固定系统。新作品需提供获批方向、底座接口和搬运安排；突出部位应在确定运输范围前评估包装及进场条件。'],
      ],
      ['获批视图、整体尺寸与明确标注的单位。', '饰面参考、照明环境和外观审批人。', '拟用底座、目的地通道与搬运责任。'],
      [['怎样让金色饰面与大堂装修协调？', '把样板放在现场石材、木饰面或金属件旁，在入口和前台分别观察，再记录选定的色调与光泽。'], ['大堂的环形雕塑要预留多大空间？', '发平面图或入口照片，注明可用高度。工作室可以结合主要动线研究轮廓开口、反光和基座周边净空。']],
    ),
    ar: entry(
      'منحوتة تجريدية ذهبية اللون: المنحنيات والتشطيب',
      'صورة ورشة لشكل تجريدي ذهبي اللون تساعد في مناقشة الانعكاسات وزوايا الرؤية ومتطلبات الإسناد لمشروع جديد.',
      [
        ['قراءة المنحنيات العاكسة', 'تُظهر الصورة شكلاً غير منتظم ذهبي اللون بحلقات ومنحنيات بارزة ودعامات في الورشة. تتغير خطوط الانعكاس عبر السطح.'],
        ['اعتماد التشطيب تحت إضاءة المشروع', 'لمشروع جديد، قارن الزوايا الرئيسية وخطوط الانعكاس تحت الإضاءة المقترحة. اتفق على عينة التشطيب ومناظر المظهر المطلوبة للاعتماد.'],
        ['تنسيق الإسناد والنقل', 'تظهر دعامات الورشة، لكن الصورة لا تشرح تثبيتاً دائماً. اطلب الاتجاه المعتمد وواجهات القاعدة وترتيب المناولة للعمل المقترح. تحتاج المناطق البارزة إلى مراجعة التغليف والوصول قبل الاتفاق على نطاق النقل.'],
      ],
      ['مناظر معتمدة وأبعاد كلية ووحدات واضحة.', 'مرجع التشطيب والإضاءة ومسؤول اعتماد المظهر.', 'القاعدة المقترحة ووصول الوجهة ومسؤوليات المناولة.'],
      [['كيف ننسق التشطيب الذهبي مع ردهة الفندق؟', 'ضعوا العينة قرب الحجر أو الخشب تحت إضاءة الردهة. قارنوا اللون واللمعان من المدخل ومن مكتب الاستقبال ثم سجلوا الاختيار.'], ['ما المساحة المناسبة لمنحوتة حلقية في الردهة؟', 'أرسلوا مخططاً أو صورة للمدخل والارتفاع المتاح. ندرس فتحة الشكل ومسار الحركة حول القاعدة.']],
    ),
    fr: entry(
      'Sculpture abstraite dorée : courbes et finition',
      'Une photo d’atelier d’une forme abstraite dorée permet d’aborder les reflets, les vues et les besoins de support d’un nouveau projet.',
      [
        ['Lire les courbes réfléchissantes', 'La photo montre une forme irrégulière dorée, avec boucles, courbes saillantes et supports d’atelier. Les lignes réfléchies varient sur les surfaces. Ces observations ne déterminent ni dimensions réelles, ni nuance de matériau, ni revêtement, ni lieu d’installation.'],
        ['Valider sous l’éclairage du projet', 'Pour une nouvelle commande, comparez vues principales et reflets avec l’éclairage prévu. Convenez d’un échantillon de finition et des vues à valider. La couleur dorée photographiée est une référence visuelle, pas une spécification de métal ou de traitement.'],
        ['Coordonner support et transport', 'Les supports d’atelier sont visibles sans expliquer une fixation permanente. Demandez orientation approuvée, interfaces du socle et manutention prévues. Les saillies nécessitent une étude de l’emballage et des accès avant de définir le transport.'],
      ],
      ['Vues approuvées, dimensions générales et unités indiquées.', 'Référence de finition, éclairage et valideur de l’apparence.', 'Socle prévu, accès à destination et responsabilités de manutention.'],
      [['Comment accorder un fini doré avec le hall ?', 'Placez l’échantillon près de la pierre ou du bois dans la lumière du hall. Comparez-le depuis l’entrée et la réception, puis notez la teinte et la brillance retenues.'], ['Quel espace prévoir pour une boucle abstraite dans le hall ?', 'Envoyez un plan ou une photo de l’entrée et la hauteur disponible. Nous étudierons l’ouverture de la forme et le passage autour du socle.']],
    ),
    es: entry(
      'Escultura abstracta dorada: curvas y acabado',
      'Una foto de taller de una forma abstracta dorada permite revisar reflejos, ángulos y necesidades de apoyo para un nuevo proyecto.',
      [
        ['Leer las curvas reflectantes', 'La foto muestra una forma irregular dorada con bucles, curvas salientes y apoyos de taller. Las líneas reflejadas cambian sobre las superficies.'],
        ['Aprobar bajo la iluminación del proyecto', 'Para un encargo nuevo, compare vistas principales y reflejos con la iluminación prevista. Acuerde muestra de acabado y vistas de aprobación. Una foto dorada es una referencia visual, no la especificación de un metal o tratamiento.'],
        ['Coordinar apoyo y transporte', 'Solicite orientación aprobada, interfaces de base y manipulación prevista. Las zonas salientes requieren revisar embalaje y accesos antes de acordar el transporte.'],
      ],
      ['Vistas aprobadas, dimensiones generales y unidades indicadas.', 'Referencia de acabado, iluminación y aprobador de apariencia.', 'Base prevista, acceso al destino y responsables de manipulación.'],
      [['¿Cómo armonizar un acabado dorado con el vestíbulo?', 'Coloque la muestra junto a la piedra o la madera bajo la iluminación real. Compare la vista desde la entrada y la recepción y registre tono y brillo.'], ['¿Cuánto espacio necesita una escultura en forma de lazo?', 'Envíe el plano o una foto de la entrada y la altura disponible. Estudiaremos el hueco de la silueta y el paso alrededor de la base.']],
    ),
    de: entry(
      'Goldfarbene abstrakte Skulptur: Kurven und Oberfläche',
      'Ein Werkstattfoto der goldfarbenen Form bietet einen Einstieg in Reflexionen, Blickwinkel und Auflagerfragen eines neuen Projekts.',
      [
        ['Reflektierende Kurven lesen', 'Das Foto zeigt eine unregelmäßige goldfarbene Form mit Schleifen, auskragenden Kurven und Werkstattauflagen. Spiegelungslinien verändern sich über die Oberflächen.'],
        ['Oberfläche unter Projektlicht freigeben', 'Vergleichen Sie für einen neuen Auftrag Hauptansichten und Spiegelungen unter geplanter Beleuchtung. Vereinbaren Sie Oberflächenmuster und Freigabeansichten. Ein goldfarbenes Foto ist eine visuelle Referenz, keine Metall- oder Behandlungsspezifikation.'],
        ['Auflager und Transport abstimmen', 'Werkstattauflagen sind sichtbar, eine dauerhafte Befestigung wird nicht erklärt. Fordern Sie freigegebene Ausrichtung, Sockelschnittstellen und Handhabung an. Vorsprünge benötigen Verpackungs- und Zugangsprüfung, bevor Transportleistungen vereinbart werden.'],
      ],
      ['Freigegebene Ansichten, Gesamtmaße und klare Einheiten.', 'Oberflächenreferenz, Beleuchtung und Erscheinungsfreigeber.', 'Geplanter Sockel, Zielzugang und Handhabungsverantwortung.'],
      [['Wie stimmen wir einen Goldton auf die Lobby ab?', 'Legen Sie das Muster im Licht der Lobby neben Stein, Holz oder Metall. Vergleichen Sie es vom Eingang und vom Empfang aus und halten Sie Farbton und Glanz fest.'], ['Wie viel Platz braucht eine abstrakte Schleife in der Lobby?', 'Ein Grundriss oder Ankunftsfoto und die verfügbare Höhe genügen für den Einstieg. Wir prüfen Öffnung, Blickachsen und den Weg um den Sockel.']],
    ),
  },
  'suspended-fish-art-installation': {
    en: entry(
      'Suspended Fish Art: Light, Spacing & Ceiling Interfaces',
      'A view of suspended fish-shaped forms shows illuminated outlines, hanging elements and wires to review against a new site’s ceiling plan.',
      [
        ['Separate outline, hanging elements and light', 'The photograph shows fish-shaped outlines with illuminated edges, suspended loop-like elements and visible wires. Read these as distinct layers of the composition. Coordinate the drops, power and access with the lighting designer and building engineer.'],
        ['Review ceiling and electrical interfaces', 'For a proposed installation, provide ceiling levels, available clear heights, services and maintenance access. Identify the parties reviewing suspension and electrical connections. Agree hanging points and installation access with the building engineer for your site.'],
        ['Approve the grouped arrangement', 'Use a reflected ceiling plan or coordinated drawing to confirm the number, orientation, spacing and relative levels of the forms. Agree the visual approval reference and assembly information. Local engineering, power provision, access equipment and site responsibilities require a written scope.'],
      ],
      ['Ceiling plan, levels, clear heights and maintenance access.', 'Proposed arrangement, light reference and artwork approval views.', 'Suspension, power and local installation responsibilities.'],
      [['When should the ceiling team review suspended artwork?', 'Bring the team in before the ceiling grid and services are fixed. Our studio can propose a layout and drop positions for the building engineer to review alongside lighting and maintenance access.'], ['How do we choose the spacing between suspended forms?', 'Mark where guests first see the installation. We can vary the spacing and drop heights on a plan and side view to compare the rhythm from those positions.']],
    ),
    zh: entry(
      '鱼形悬挂艺术：灯光、间距与吊顶接口',
      '鱼形悬挂造型实拍呈现发光轮廓、垂挂元素与吊线，可结合新场地吊顶平面讨论。',
      [
        ['分清轮廓、垂挂元素与光', '图中可见发光鱼形外轮廓、垂挂的环状元素及吊线，可分别观察各层关系。照片本身不说明材料、电气规格、支承荷载或所在建筑身份。'],
        ['核对吊顶和电气接口', '新项目应提供吊顶标高、可用净空、设备管线和维护通道，并指定吊挂与电气连接的审核方。'],
        ['审批成组排布', '用吊顶平面或协调图确认造型数量、方向、间距和相对标高，约定外观审批参考与组装资料。当地工程、供电、作业设备和现场责任需写入范围。'],
      ],
      ['吊顶平面、标高、净空和维护通道。', '拟用排布、灯光参考与图稿审批视图。', '吊挂、供电和当地安装责任。'],
      [['吊挂艺术装置何时需要吊顶团队介入？', '在天花网格和机电管线定案前一起核对。工作室可提供布局和吊点建议，供建筑结构工程师结合灯光与检修空间复核。'], ['悬挂构件之间的间距怎么确定？', '标出客人最先看见装置的位置。通过平面图与侧视图比较不同间距和垂落高度的视觉节奏。']],
    ),
    ar: entry(
      'فن الأسماك المعلق: الضوء والتباعد وواجهات السقف',
      'تُظهر أشكال الأسماك المعلقة حواف مضيئة وعناصر متدلية وأسلاكاً لمراجعتها مع مخطط سقف موقع جديد.',
      [
        ['فصل الشكل والعناصر المتدلية والضوء', 'تظهر في الصورة أشكال أسماك بحواف مضيئة وعناصر حلقية متدلية وأسلاك ظاهرة. اقرأها كطبقات مستقلة للتكوين.'],
        ['مراجعة السقف والواجهات الكهربائية', 'لتركيب مقترح، قدّم مناسيب السقف والخلوص والخدمات ووصول الصيانة. حدّد مراجعي التعليق والتوصيلات الكهربائية.'],
        ['اعتماد الترتيب الجماعي', 'استخدم مخطط سقف أو رسماً منسقاً لتأكيد العدد والاتجاه والتباعد والمناسيب النسبية. اتفق على مرجع المظهر ومعلومات التجميع. تتطلب الهندسة المحلية والطاقة ومعدات الوصول والمسؤوليات نطاقاً مكتوباً.'],
      ],
      ['مخطط السقف والمناسيب والخلوص ووصول الصيانة.', 'الترتيب المقترح ومرجع الضوء ومناظر اعتماد الرسومات.', 'مسؤوليات التعليق والطاقة والتركيب المحلي.'],
      [['متى يشارك فريق السقف في تخطيط العمل المعلق؟', 'قبل تثبيت شبكة السقف والخدمات. نقترح توزيع العناصر ليراجعه مهندس المبنى مع الإضاءة ومتطلبات الصيانة.'], ['كيف نحدد المسافة بين الأشكال المعلقة؟', 'حددوا نقاط الرؤية عند الدخول. قارنوا المسافات وارتفاعات التعليق في المسقط والمنظر الجانبي.']],
    ),
    fr: entry(
      'Poissons suspendus : lumière, espacement et plafond',
      'Des formes de poissons suspendues montrent contours lumineux, éléments pendants et câbles à comparer au plan d’un nouveau plafond.',
      [
        ['Distinguer forme, éléments pendants et lumière', 'La photo montre des contours de poissons lumineux, des éléments en boucles et des câbles visibles. Lisez ces couches séparément. L’image n’identifie ni matériau, spécification électrique, charges de support ni bâtiment.'],
        ['Étudier plafond et interfaces électriques', 'Pour une nouvelle installation, fournissez niveaux, hauteurs libres, réseaux et accès d’entretien. Identifiez les responsables de la suspension et des raccordements électriques.'],
        ['Valider la composition groupée', 'Un plan de plafond ou dessin coordonné doit fixer nombre, orientations, espacements et niveaux relatifs. Convenez de la référence visuelle et du montage. Ingénierie locale, alimentation, moyens d’accès et responsabilités exigent un périmètre écrit.'],
      ],
      ['Plan du plafond, niveaux, dégagements et accès d’entretien.', 'Composition prévue, lumière de référence et vues à valider.', 'Responsabilités de suspension, alimentation et pose locale.'],
      [['Quand consulter l’équipe chargée du plafond ?', 'Avant de figer le plafond et les réseaux. Nous pouvons proposer une implantation que l’ingénieur du bâtiment examinera avec l’éclairage et les accès de maintenance.'], ['Comment espacer les formes suspendues ?', 'Marquez les vues d’arrivée. Comparez les intervalles et les hauteurs de suspension en plan et en élévation.']],
    ),
    es: entry(
      'Peces suspendidos: luz, separación y techo',
      'Una vista de peces suspendidos muestra contornos iluminados, elementos colgantes y cables para revisar con el plano del nuevo techo.',
      [
        ['Separar contorno, elementos colgantes y luz', 'La fotografía muestra contornos de peces iluminados, elementos en forma de bucle y cables visibles. Léalo como capas distintas.'],
        ['Revisar techo e interfaces eléctricas', 'Para una instalación nueva, aporte niveles, alturas libres, instalaciones y acceso de mantenimiento. Identifique revisores de suspensión y conexiones.'],
        ['Aprobar la composición del conjunto', 'Use un plano de techo o dibujo coordinado para confirmar número, orientación, separación y niveles relativos. Acuerde referencia visual e información de montaje. Ingeniería local, alimentación, equipos de acceso y responsabilidades requieren alcance escrito.'],
      ],
      ['Plano de techo, niveles, alturas libres y mantenimiento.', 'Disposición propuesta, luz y vistas de aprobación.', 'Responsables de suspensión, alimentación e instalación local.'],
      [['¿Cuándo debe intervenir el equipo del techo?', 'Antes de cerrar el diseño del techo y sus instalaciones. Podemos proponer posiciones para que el ingeniero revise cargas, iluminación y mantenimiento.'], ['¿Cómo se elige la distancia entre las formas suspendidas?', 'Marque las vistas de llegada. Compare separaciones y alturas en planta y alzado desde esos puntos.']],
    ),
    de: entry(
      'Hängende Fischformen: Licht, Abstand und Decke',
      'Die Ansicht hängender Fischformen zeigt beleuchtete Konturen, Hängeelemente und Drähte zur Prüfung mit einem neuen Deckenplan.',
      [
        ['Kontur, Hängeelemente und Licht unterscheiden', 'Das Foto zeigt Fischkonturen mit Leuchtkanten, hängenden Schlaufen und sichtbaren Drähten. Betrachten Sie diese als getrennte Gestaltungsebenen. Material, Elektrospezifikation, Auflagerlasten und Gebäudeidentität werden nicht belegt.'],
        ['Decke und Elektroschnittstellen prüfen', 'Liefern Sie für ein neues Projekt Deckenhöhen, Freiräume, Leitungen und Wartungszugang. Benennen Sie Prüfer für Aufhängung und Elektrik. Dekoratives Erscheinungsbild belegt kein zertifiziertes oder für andere Gebäude geeignetes Hängesystem.'],
        ['Gruppenanordnung freigeben', 'Bestätigen Sie Anzahl, Ausrichtung, Abstände und Höhen mit Deckenplan oder abgestimmter Zeichnung. Vereinbaren Sie Erscheinungsreferenz und Montageinformationen. Örtliche Ingenieurleistungen, Stromversorgung, Zugangsmittel und Zuständigkeiten benötigen einen schriftlichen Umfang.'],
      ],
      ['Deckenplan, Höhen, Freiräume und Wartungszugang.', 'Geplante Anordnung, Lichtreferenz und Freigabeansichten.', 'Verantwortung für Aufhängung, Strom und örtliche Montage.'],
      [['Wann sollte die Deckenplanung einbezogen werden?', 'Vor der Festlegung von Deckenraster und Haustechnik. Wir schlagen Anordnung und Abhängehöhen zur Abstimmung mit Tragwerksplanung und Lichtplanung vor.'], ['Wie bestimmen wir den Abstand der hängenden Formen?', 'Markieren Sie die ersten Blickpunkte. Vergleichen Sie Abstände und Höhen im Grundriss und in der Seitenansicht.']],
    ),
  },
  'petal-form-sculpture-display': {
    en: entry(
      'Petal-Form Sculpture: Edges, Perforations & Plinth',
      'A silver-coloured petal form and black display plinth show how edges, openings and the base can be reviewed together for a new venue.',
      [
        ['Read the petal edges and perforations', 'The photograph presents overlapping petal-like curves, small visible openings and a silver-coloured surface. Review the overall outline and the relationship between solid areas and perforations. Agree the metal, light source and scale when developing the design for your own space.'],
        ['Review the sculpture-to-plinth relationship', 'A black rectangular plinth is visible below the form. For another site, confirm whether the plinth is included, how the sculpture connects to it and how the combined footprint relates to circulation. Agree the fixing layout with the site engineer.'],
        ['Define customer-facing approval views', 'For a retail or dining brief, request front, side and close-view references alongside the placement plan. Discuss touch zones, accessible circulation, cleaning and the required finish sample.'],
      ],
      ['Approved petal profile, opening pattern and overall dimensions.', 'Plinth size, finish, inclusion in scope and connection requirements.', 'Customer routes, contact areas and appearance approval views.'],
      [['How should we specify the plinth for a flower sculpture?', 'Give the plinth its own quotation line. Include footprint, surface finish, connection to the stem, packing and which team will position it on site.'], ['How can lighting be integrated between overlapping petals?', 'Mark the openings you want to glow on front and side views. The lighting designer and fabricator can then coordinate the light source, cabling and access for replacement.']],
    ),
    zh: entry(
      '花瓣造型雕塑：边缘、开孔与陈列底座',
      '银色花瓣造型与黑色底座的整体实拍，帮助新场地共同评估边缘、开孔与底座关系。',
      [
        ['观察花瓣边缘与开孔', '照片呈现交叠的花瓣状曲面、小开孔和银色表面，可观察整体轮廓及实面与孔洞的关系。'],
        ['核对雕塑与底座关系', '造型下方可见黑色矩形底座。新场地应确认底座是否包含、雕塑如何与之连接，以及总占地与通行的关系；不能根据陈列照片推断永久固定细节。'],
        ['明确顾客视角审批', '门店或餐饮简报应结合摆放平面，提供正面、侧面和近看参考，讨论触碰区域、无障碍通行、清洁及饰面样板。'],
      ],
      ['获批花瓣轮廓、开孔图案与整体尺寸。', '底座尺寸、饰面、供货范围和连接要求。', '顾客动线、接触区域与外观审批视图。'],
      [['花形雕塑的底座怎么报价？', '把底座单独列项，写明占地、饰面、与花茎的连接、包装和现场就位的责任方。'], ['花瓣之间怎么布灯？', '在正面和侧面标出希望透光的开口，再与灯光设计师、制作团队确定光源、走线和更换通道。']],
    ),
    ar: entry(
      'منحوتة البتلات: الحواف والفتحات وقاعدة العرض',
      'يوضح شكل بتلات فضي اللون مع قاعدة سوداء كيفية مراجعة الحواف والفتحات والقاعدة معاً لمكان جديد.',
      [
        ['قراءة الحواف والفتحات', 'تُظهر الصورة منحنيات بتلات متداخلة وفتحات صغيرة وسطحاً فضي اللون. راجع المحيط والعلاقة بين الأجزاء المصمتة والفتحات.'],
        ['مراجعة علاقة المنحوتة بالقاعدة', 'تظهر قاعدة سوداء مستطيلة أسفل الشكل. لموقع آخر، أكّد شمول القاعدة ووصلة المنحوتة والمساحة الكلية وعلاقتها بالحركة. لا تستنتج تفاصيل التثبيت الدائم من صورة العرض.'],
        ['تحديد مناظر اعتماد مواجهة للزبائن', 'لمتجر أو مطعم، اطلب مناظر أمامية وجانبية وقريبة مع مخطط الموضع. ناقش اللمس والحركة الميسرة والتنظيف وعينة التشطيب.'],
      ],
      ['مقطع بتلات ونمط فتحات وأبعاد معتمدة.', 'أبعاد القاعدة وتشطيبها وشمولها ومتطلبات وصلتها.', 'مسارات الزبائن ومناطق التلامس ومناظر الاعتماد.'],
      [['ما التفاصيل التي يتضمنها عرض سعر القاعدة؟', 'حددوا المساحة والتشطيب ووصلة الساق والتغليف والجهة التي ستضع القاعدة في موقعها.'], ['كيف نضيف الضوء بين البتلات؟', 'حددوا الفتحات المطلوبة في المنظر الأمامي والجانبي. ينسق مصمم الإضاءة وفريق التصنيع مواضع المصابيح والكابلات ومسار الاستبدال.']],
    ),
    fr: entry(
      'Sculpture en pétales : arêtes, ouvertures et socle',
      'Une forme argentée en pétales et son socle noir permettent d’étudier ensemble arêtes, ouvertures et base pour un nouveau lieu.',
      [
        ['Lire les arêtes et les ouvertures', 'La photo présente des courbes de pétales superposées, de petites ouvertures et une surface argentée. Examinez le contour et la relation entre pleins et perforations.'],
        ['Étudier la relation au socle', 'Un socle rectangulaire noir apparaît sous la forme. Pour un autre site, confirmez son inclusion, le raccord à la sculpture et l’emprise totale par rapport à la circulation. La photo ne décrit pas les fixations permanentes.'],
        ['Définir les vues côté public', 'Pour une boutique ou un restaurant, demandez vues avant, latérales et rapprochées avec le plan d’implantation. Étudiez contact, accessibilité, nettoyage et échantillon.'],
      ],
      ['Profil de pétales, perforations et dimensions approuvés.', 'Dimensions, finition, inclusion et raccords du socle.', 'Parcours clients, zones de contact et vues à valider.'],
      [['Que préciser dans le devis du socle ?', 'Demandez une ligne précisant emprise, finition, liaison avec la tige, emballage et mise en place sur site.'], ['Comment éclairer les espaces entre les pétales ?', 'Repérez les ouvertures en vue de face et de côté. L’éclairagiste et le fabricant pourront définir les sources, les câbles et les accès de remplacement.']],
    ),
    es: entry(
      'Escultura de pétalos: bordes, perforaciones y pedestal',
      'Una forma plateada de pétalos con pedestal negro permite estudiar conjuntamente bordes, aperturas y base para un nuevo local.',
      [
        ['Leer bordes y perforaciones', 'La fotografía muestra curvas de pétalos superpuestas, pequeñas aperturas y superficie plateada. Revise silueta y relación entre zonas sólidas y perforadas.'],
        ['Revisar la relación con el pedestal', 'Se ve un pedestal negro rectangular bajo la forma. Para otro lugar, confirme su inclusión, conexión y huella conjunta respecto a los recorridos. La foto no define fijaciones permanentes.'],
        ['Definir las vistas hacia el cliente', 'Para tienda o restaurante, solicite vistas frontales, laterales y cercanas junto al plano. Revise contacto, accesibilidad, limpieza y muestra.'],
      ],
      ['Perfil de pétalos, perforaciones y dimensiones aprobados.', 'Dimensiones, acabado, inclusión y conexión del pedestal.', 'Recorridos, zonas de contacto y vistas de aprobación.'],
      [['¿Qué debe incluir la partida de la peana?', 'Indique dimensiones, acabado, unión con el tallo, embalaje y quién la colocará en obra.'], ['¿Cómo integrar luz entre los pétalos?', 'Marque las aberturas en las vistas frontal y lateral y coordine luminaria, cables y acceso para sustitución.']],
    ),
    de: entry(
      'Blütenform-Skulptur: Kanten, Öffnungen und Sockel',
      'Silberfarbene Blütenform und schwarzer Sockel zeigen, wie Kanten, Öffnungen und Basis gemeinsam für einen neuen Ort geprüft werden können.',
      [
        ['Kanten und Öffnungen lesen', 'Das Foto zeigt überlagerte Blütenkurven, kleine Öffnungen und eine silberfarbene Oberfläche. Prüfen Sie Kontur und das Verhältnis von geschlossenen und perforierten Flächen. Metallgüte, Verfahren, Lichtquelle oder tatsächliche Größe werden nicht belegt.'],
        ['Beziehung zum Sockel prüfen', 'Unter der Form ist ein schwarzer rechteckiger Sockel sichtbar. Klären Sie für einen anderen Ort dessen Lieferumfang, Anschluss und Gesamtstellfläche im Verhältnis zu Wegen. Das Foto erklärt keine dauerhafte Befestigung.'],
        ['Kundenbezogene Freigabeansichten festlegen', 'Fordern Sie für Handel oder Gastronomie Vorder-, Seiten- und Nahansichten zum Lageplan an. Besprechen Sie Kontaktzonen, barrierefreie Wege, Reinigung und Muster.'],
      ],
      ['Freigegebenes Profil, Öffnungsmuster und Gesamtmaße.', 'Sockelmaße, Oberfläche, Lieferumfang und Verbindung.', 'Kundenwege, Kontaktzonen und Freigabeansichten.'],
      [['Welche Angaben gehören in das Angebot für den Sockel?', 'Führen Sie Standfläche, Oberfläche, Anschluss an den Stiel, Verpackung und Positionierung auf der Baustelle gesondert auf.'], ['Wie lässt sich Licht zwischen den Blütenblättern einbauen?', 'Markieren Sie die gewünschten Lichtöffnungen in Vorder- und Seitenansicht. Stimmen Sie Leuchten, Kabel und Wartungszugang ab.']],
    ),
  },
  'warm-abstract-sculpture-plinth': {
    en: entry(
      'Warm Abstract Sculpture: Surface & Plinth Review',
      'A warm-coloured curved form on a textured plinth provides a reference for reviewing surface appearance, orientation and a new display’s base interface.',
      [
        ['Review curvature and surface appearance', 'The photograph shows a warm-coloured curved form with visible depressions and changes in reflected light. A plain background helps separate its outline from the base. Compare the photographed colour with a sample labelled with the proposed metal and patina.'],
        ['Approve the textured plinth interface', 'The form is presented on a dark textured rectangular plinth. A new commission needs agreed orientation, overall proportions, support details and the interface between the two elements. Ask for the relevant drawings rather than treating the photographed contact area as an engineered fixing detail.'],
        ['Document the reference for repeat displays', 'If several displays are proposed, identify the approved views, finish reference and sample or first-article record to compare. List location differences, base requirements and receiving conditions. Tailor the review to the quantities, dates and sites in your order.'],
      ],
      ['Approved outline, orientation and dimensions of both elements.', 'Finish sample and agreed views for appearance comparison.', 'Quantity by location, base responsibility and delivery conditions.'],
      [['How should we match a warm-toned sculpture to nearby finishes?', 'Compare a labelled sample beside the wall, stone or metalwork under the venue lighting. Record the base material, colour and sheen of the selected finish.'], ['How can several venues use a consistent sculptural finish?', 'Approve one physical sample and identify it in every order. Record lighting, plinth dimensions and viewing distances separately for each venue.']],
    ),
    zh: entry(
      '暖色抽象雕塑：表面外观与底座配合',
      '纹理底座上的暖色曲面造型，为新陈列项目讨论表面外观、方向和底座接口提供参考。',
      [
        ['观察曲率与表面外观', '照片中暖色曲面可见凹陷及光线反射变化，素色背景有助于区分造型与底座。'],
        ['审批纹理底座接口', '造型置于深色纹理矩形底座上。新委托需确认方向、整体比例、支承细节及两部分接口；应查看相应图纸，不能把照片中的接触部位当成已审核固定详图。'],
        ['为重复陈列留档参考', '若计划多件陈列，应确定用于比较的获批视图、饰面参考及样板或首件记录，并列出各地点差异、底座要求和收货条件。'],
      ],
      ['两部分的获批轮廓、方向和尺寸。', '饰面样板及约定用于外观比较的视图。', '各地点数量、底座责任与交付条件。'],
      [['暖色雕塑如何与周围饰面配色？', '将标记好的样板放在现场灯光下，与墙面、石材和金属件比对，记录选定的基材、颜色和光泽。'], ['多家门店怎样保持同一款饰面？', '确认一块实物签样，并在各门店订单中引用其编号。分别记录每处的灯光、底座尺寸和观看距离。']],
    ),
    ar: entry(
      'منحوتة تجريدية دافئة اللون: السطح والقاعدة',
      'شكل منحني دافئ اللون على قاعدة ذات ملمس يوفر مرجعاً لمراجعة السطح والاتجاه ووصلة قاعدة عرض جديد.',
      [
        ['مراجعة الانحناء والمظهر', 'تُظهر الصورة شكلاً دافئ اللون مع تجاويف وتغيرات في الضوء المنعكس. تفصل الخلفية البسيطة المحيط عن القاعدة.'],
        ['اعتماد وصلة القاعدة', 'يُعرض الشكل على قاعدة مستطيلة داكنة ذات ملمس. يحتاج العمل الجديد لاتجاه ونسب وإسناد وواجهة معتمدة بين العنصرين. اطلب الرسومات بدلاً من اعتبار التلامس المصوّر تفصيلاً هندسياً معتمداً للتثبيت.'],
        ['توثيق مرجع للعروض المتكررة', 'عند اقتراح عدة قطع، حدّد المناظر والتشطيب وسجل العينة أو القطعة الأولى للمقارنة. سجّل اختلافات المواقع والقواعد والاستلام. هذه مراجعة لطلب جديد وليست إثباتاً لبرنامج إنتاج متكرر قائم.'],
      ],
      ['المحيط والاتجاه والأبعاد المعتمدة للعنصرين.', 'عينة تشطيب ومناظر متفق عليها للمقارنة.', 'الكميات حسب الموقع ومسؤولية القاعدة والتسليم.'],
      [['كيف ننسق اللون الدافئ مع التشطيبات المحيطة؟', 'قارنوا العينة المميزة برقم مع الجدار والمعدن في ضوء المكان. دوّنوا مادة الأساس واللون واللمعان.'], ['كيف نحافظ على تشطيب متناسق في مواقع متعددة؟', 'اعتمدوا عينة مادية مشتركة وأدرجوا مرجعها في كل طلب. سجّلوا الإضاءة وأبعاد القاعدة ومسافة المشاهدة لكل موقع.']],
    ),
    fr: entry(
      'Sculpture abstraite aux tons chauds : surface et socle',
      'Une forme courbe aux tons chauds sur un socle texturé sert à examiner surface, orientation et interface d’une nouvelle présentation.',
      [
        ['Examiner courbure et surface', 'La photo montre une forme chaude avec creux et variations de reflets. Le fond uni distingue contour et socle.'],
        ['Valider l’interface du socle texturé', 'La forme repose sur un socle rectangulaire sombre et texturé. Une commande exige orientation, proportions, supports et interface convenus. Demandez les plans ; le contact photographié n’est pas un détail de fixation validé par ingénierie.'],
        ['Documenter la référence de répétition', 'Pour plusieurs présentations, définissez vues, finition et échantillon ou première pièce de comparaison. Listez variantes de site, socles et réception. Cette démarche concerne une nouvelle commande, sans prouver un programme de série existant.'],
      ],
      ['Contour, orientation et dimensions approuvés des deux éléments.', 'Échantillon et vues convenues pour comparer l’apparence.', 'Quantité par site, socle et conditions de livraison.'],
      [['Comment harmoniser une teinte chaude avec les finitions de la salle ?', 'Comparez l’échantillon aux revêtements voisins sous la lumière du lieu. Consignez le support, la couleur et la brillance.'], ['Comment reproduire une finition sur plusieurs sites ?', 'Validez un échantillon physique commun. Notez séparément l’éclairage, le socle et les distances de vue de chaque lieu.']],
    ),
    es: entry(
      'Escultura abstracta cálida: superficie y pedestal',
      'Una forma curva cálida sobre base texturada permite revisar apariencia, orientación y conexión para una nueva presentación.',
      [
        ['Revisar curvatura y apariencia', 'La foto muestra una forma cálida con depresiones y variaciones de luz reflejada. El fondo liso separa silueta y pedestal.'],
        ['Aprobar la interfaz del pedestal', 'La forma se presenta en un pedestal oscuro rectangular texturado. El nuevo encargo necesita orientación, proporciones, apoyo y conexión acordados.'],
        ['Documentar la referencia para repetir', 'Para varias presentaciones, identifique vistas, acabado y muestra o primera pieza de comparación. Enumere diferencias de sitio, bases y recepción. Es una revisión para un pedido nuevo, no evidencia de un programa de producción repetida existente.'],
      ],
      ['Silueta, orientación y dimensiones aprobadas de ambos elementos.', 'Muestra y vistas para comparar apariencia.', 'Cantidad por lugar, responsabilidad de base y entrega.'],
      [['¿Cómo combinar un tono cálido con los acabados cercanos?', 'Compare la muestra junto a la pared y los metales bajo la luz del local. Registre el sustrato, color y brillo elegidos.'], ['¿Cómo mantener un acabado coherente en varios locales?', 'Apruebe una muestra física común y cite su referencia en los pedidos. Documente la iluminación y la peana de cada local.']],
    ),
    de: entry(
      'Warme abstrakte Skulptur: Oberfläche und Sockel',
      'Eine warmfarbene Kurvenform auf strukturiertem Sockel unterstützt die Prüfung von Oberfläche, Ausrichtung und einer neuen Sockelschnittstelle.',
      [
        ['Krümmung und Erscheinung prüfen', 'Das Foto zeigt eine warme Form mit Vertiefungen und wechselnden Reflexionen. Ein neutraler Hintergrund trennt Kontur und Sockel. Farbe und sichtbare Textur belegen weder Bronze, Patinarezept noch bestätigte Materialzusammensetzung.'],
        ['Strukturierte Sockelschnittstelle freigeben', 'Die Form steht auf einem dunklen strukturierten Rechtecksockel. Ein neuer Auftrag benötigt vereinbarte Ausrichtung, Proportionen, Auflager und Verbindung. Fordern Sie Zeichnungen an; die fotografierte Kontaktfläche ist kein statisch freigegebenes Befestigungsdetail.'],
        ['Vergleich für wiederholte Aufstellungen dokumentieren', 'Definieren Sie bei mehreren Präsentationen Ansichten, Oberfläche und Muster oder Erststück zum Vergleich. Listen Sie Standortunterschiede, Sockel und Annahmebedingungen auf.'],
      ],
      ['Freigegebene Kontur, Ausrichtung und Maße beider Elemente.', 'Muster und vereinbarte Erscheinungsvergleichsansichten.', 'Mengen je Ort, Sockelzuständigkeit und Lieferbedingungen.'],
      [['Wie passt ein warmer Farbton zu den benachbarten Oberflächen?', 'Vergleichen Sie das beschriftete Muster bei der vorgesehenen Beleuchtung mit den angrenzenden Materialien. Halten Sie Grundmaterial, Farbe und Glanz fest.'], ['Wie lässt sich die Oberfläche an mehreren Standorten abstimmen?', 'Geben Sie ein gemeinsames Referenzmuster frei. Erfassen Sie Licht, Sockelmaße und Betrachtungsabstände je Standort.']],
    ),
  },
  'illuminated-portrait-sculpture-fabrication': {
    en: entry(
      'Illuminated Portrait Sculpture: Form & Light',
      'A workshop view of a decorative portrait shows gold-coloured ornament and illuminated details to discuss alongside approved artwork and electrical scope.',
      [
        ['Read portrait, ornament and illuminated details', 'The photograph shows a decorative portrait with a gold-coloured headdress, light elements and visible workshop surroundings. Observe how the face, ornament and lights form separate visual areas. Choose the pose and colour breaks from the character artwork approved for your visitor space.'],
        ['Freeze the approved artwork and colour areas', 'For a new piece, provide approved front, side and rear views with the pose, proportions and colour references. Identify the person approving the sculptural interpretation. Start with original artwork or a design you have permission to commission.'],
        ['Separate sculpture and electrical scope', 'Mark the light sources, cabling and maintenance access to be developed with the lighting team. Agree the supplied components, connection responsibilities, access for maintenance and the sample or first-article review required before release.'],
      ],
      ['Authorised artwork, approved views, pose and controlling dimensions.', 'Colour and finish references with a named appearance approver.', 'Lighting scope, connection responsibility and maintenance access.'],
      [['What artwork should we send for a custom character portrait?', 'Share front and profile views of the artwork you are authorised to use. Mark the colours and facial details that should read clearly from the visitor route.'], ['What should a quotation cover for an illuminated portrait?', 'List the light source, driver, access for replacement and the connection to the building supply. Ask the studio and local electrician to mark their respective scopes.']],
    ),
    zh: entry(
      '发光人物雕塑：形体、装饰与灯光配合',
      '装饰人物的车间实拍呈现金色装饰与发光细节，可结合获批图稿和电气范围一起讨论。',
      [
        ['分清人物、装饰与发光细节', '照片中可见带金色头饰、灯光元素的装饰人物及车间环境，可分别观察面部、装饰和灯光区域。照片不确认具体角色名称、项目客户、材料牌号或场所已完工。'],
        ['固定获批图稿与色彩区域', '新作品应提供获批正、侧、背视图，以及姿态、比例和颜色参考，并指定实体造型审批人。图稿须原创或具有相应授权，照片本身不授予复制权限。'],
        ['分别明确雕塑和电气范围', '需约定供货构件、接线责任、维护空间及放行前要求的样板或首件审核。'],
      ],
      ['有权使用的图稿、获批视图、姿态和控制尺寸。', '颜色与饰面参考，以及指定外观审批人。', '灯光范围、连接责任和维护通道。'],
      [['定制角色头像需要提供什么图？', '提供有权使用的正面和侧面图，标记配色及游客从主要动线应能辨认的面部特征。'], ['发光头像雕塑的报价应包含哪些电气项目？', '列出光源、驱动、电源接驳和更换部件的检修口，由制作方与现场电工划分工作范围。']],
    ),
    ar: entry(
      'منحوتة شخصية مضيئة: الشكل والزخرفة والضوء',
      'منظر ورشة لشخصية زخرفية يظهر عناصر ذهبية اللون وتفاصيل مضيئة لمناقشتها مع الرسومات المعتمدة والنطاق الكهربائي.',
      [
        ['قراءة الوجه والزخرفة والإضاءة', 'تُظهر الصورة شخصية زخرفية بغطاء رأس ذهبي اللون وعناصر مضيئة داخل الورشة. لاحظ الوجه والزخرفة والضوء كمناطق بصرية مستقلة.'],
        ['تثبيت الرسومات والألوان المعتمدة', 'للعمل الجديد، قدّم مناظر أمامية وجانبية وخلفية معتمدة مع الوضعية والنسب والألوان ومسؤول اعتماد التفسير المجسّم. تُطلب رسومات أصلية أو مصرح بها؛ الصورة وحدها لا تمنح حقوق إعادة الإنتاج.'],
        ['فصل النحت والنطاق الكهربائي', 'اتفقوا على المكونات الموردة والتوصيل ووصول الصيانة والعينة أو القطعة الأولى المطلوبة قبل السماح بالمتابعة.'],
      ],
      ['رسومات مصرح بها ومناظر ووضعية وأبعاد معتمدة.', 'مراجع ألوان وتشطيب ومسؤول اعتماد المظهر.', 'نطاق الضوء والتوصيل ووصول الصيانة.'],
      [['ما الرسومات المطلوبة لتصنيع وجه شخصية مخصصة؟', 'أرسلوا مسقطاً أمامياً وجانبياً مسموحاً باستخدامهما. حددوا الألوان والملامح التي يجب أن تظهر للزوار.'], ['ما الذي يشمله تسعير الإضاءة لمنحوتة الوجه؟', 'اذكروا مصدر الضوء ووحدة التشغيل وإمكانية الاستبدال ووصلة كهرباء المبنى. وزعوا الأعمال بين الورشة والكهربائي المحلي.']],
    ),
    fr: entry(
      'Portrait sculpté lumineux : forme et lumière',
      'Une vue d’atelier montre portrait décoratif, ornement doré et lumière à étudier avec le visuel approuvé et le périmètre électrique.',
      [
        ['Lire portrait, ornement et lumière', 'La photo montre un portrait décoratif avec coiffe dorée, éléments lumineux et environnement d’atelier. Distinguez visage, ornement et lumière. L’image n’identifie ni personnage nommé, client, nuance de matériau ni lieu achevé.'],
        ['Figer le visuel et les couleurs approuvés', 'Pour une nouvelle pièce, fournissez vues avant, latérales et arrière avec pose, proportions et couleurs. Identifiez le valideur de l’interprétation sculptée. Des visuels originaux ou autorisés sont nécessaires ; la photo ne donne aucun droit de reproduction.'],
        ['Distinguer sculpture et électricité', 'Les lumières visibles invitent à préciser les interfaces électriques, sans prouver un système certifié. Convenez des composants, raccordements, accès d’entretien et échantillon ou première pièce à examiner avant lancement.'],
      ],
      ['Visuel autorisé, vues, pose et dimensions de référence.', 'Couleurs, finition et valideur de l’apparence.', 'Périmètre lumineux, raccordements et accès d’entretien.'],
      [['Quels visuels fournir pour un portrait sur mesure ?', 'Envoyez les vues de face et de profil que vous êtes autorisé à utiliser, avec les couleurs et les traits à préserver.'], ['Que chiffrer pour l’éclairage d’un portrait sculpté ?', 'Détaillez source, alimentation, accès de remplacement et raccordement au bâtiment. Répartissez les tâches entre atelier et électricien local.']],
    ),
    es: entry(
      'Retrato escultórico iluminado: forma y luz',
      'Una vista de taller muestra retrato decorativo, adorno dorado y detalles luminosos para revisar con el diseño aprobado y el alcance eléctrico.',
      [
        ['Leer retrato, adorno y detalles luminosos', 'La foto muestra un retrato decorativo con tocado dorado, luces y entorno de taller. Distinga cara, adorno y luz como áreas visuales.'],
        ['Fijar diseño y colores aprobados', 'Para una pieza nueva, aporte vistas frontales, laterales y traseras con postura, proporciones y colores. Nombre al aprobador de la interpretación escultórica. Se exige diseño original o autorizado; la foto no concede derechos de reproducción.'],
        ['Separar escultura y electricidad', 'Acuerde componentes suministrados, conexiones, acceso de mantenimiento y revisión de muestra o primera pieza antes de autorizar.'],
      ],
      ['Diseño autorizado, vistas, postura y dimensiones de referencia.', 'Colores, acabado y aprobador de apariencia.', 'Alcance de iluminación, conexión y mantenimiento.'],
      [['¿Qué dibujos se necesitan para un retrato de personaje?', 'Comparta vistas frontal y de perfil que tenga derecho a utilizar. Marque colores y rasgos esenciales desde el recorrido del visitante.'], ['¿Qué debe cubrir el presupuesto de un retrato iluminado?', 'Separe la fuente de luz, el controlador, la conexión eléctrica y el acceso de mantenimiento. Defina las tareas del taller y del electricista local.']],
    ),
    de: entry(
      'Beleuchtete Porträtskulptur: Form und Licht',
      'Ein Werkstattbild zeigt dekoratives Porträt, goldfarbene Ornamente und Lichtdetails zur Abstimmung mit Vorlage und Elektroleistungsumfang.',
      [
        ['Porträt, Ornament und Licht lesen', 'Das Foto zeigt ein dekoratives Porträt mit goldfarbenem Kopfschmuck, Leuchtelementen und Werkstattumgebung. Betrachten Sie Gesicht, Ornament und Licht getrennt. Benannte Figur, Kunde, Materialgüte oder fertiggestellter Ort werden nicht belegt.'],
        ['Freigegebene Vorlage und Farben festlegen', 'Liefern Sie für ein neues Werk Vorder-, Seiten- und Rückansichten mit Pose, Proportionen und Farbreferenzen. Benennen Sie den Erscheinungsfreigeber. Eigene oder autorisierte Vorlagen sind erforderlich; ein Foto erteilt kein Vervielfältigungsrecht.'],
        ['Skulptur und Elektrik trennen', 'Vereinbaren Sie Bauteile, Anschlüsse, Wartungszugang und Muster- oder Erststückprüfung vor Freigabe.'],
      ],
      ['Autorisierte Vorlage, Ansichten, Pose und Bezugsmaße.', 'Farb- und Oberflächenreferenzen sowie Freigeber.', 'Lichtumfang, Anschlussverantwortung und Wartungszugang.'],
      [['Welche Vorlagen benötigt das Atelier für ein Figurenporträt?', 'Senden Sie freigegebene Vorder- und Profilansichten sowie Farben und Merkmale, die vom Besucherweg aus erkennbar sein sollen.'], ['Welche Beleuchtungsleistungen gehören ins Angebot?', 'Listen Sie Lichtquelle, Treiber, Austauschzugang und Gebäudeanschluss auf. Ordnen Sie die Arbeiten dem Atelier und der örtlichen Elektrofachkraft zu.']],
    ),
  },
  'leaf-face-sculpture-fabrication': {
    en: entry(
      'Leaf-Face Sculpture: Texture, Colour & Detail',
      'A workshop photograph of a face with leaf-like forms and butterflies offers a close view of painted texture, colour boundaries and projecting detail.',
      [
        ['Inspect leaf-like forms and butterfly details', 'The photograph shows a face in profile surrounded by projecting leaf-like forms, butterfly details and green and grey surface areas. Workshop surroundings remain visible. These observations describe the pictured work without identifying a material composition, named character, client or finished project location.'],
        ['Agree texture and close-view appearance', 'For a new interpretation, approve motif drawings and the relationship between face, leaves and butterflies. Use close views to define texture and colour boundaries, then agree a sample and approver. Review the texture in raking light and ask for the proposed process and outdoor care method.'],
        ['Review base, handling and visitor contact', 'The base and projecting details should be considered together when planning another commission. Request the intended fixing interface, packing protection and cleaning access. Identify touch, seating or play uses early so the design team can review the specific loads and safety requirements.'],
      ],
      ['Authorised motif drawings, profile views and overall dimensions.', 'Texture and colour references with close-view approval criteria.', 'Base interface, packing protection and intended visitor contact.'],
      [['How do we choose the texture for a layered landscape sculpture?', 'Compare a sample at eye level in the intended light. Check how the relief reads from the path and how a maintenance team can reach deep folds.'], ['Can the leaf and butterfly arrangement be customised?', 'Mark the leaves and openings that matter most on a sketch. The studio can develop their spacing and depth around the main viewing angle.']],
    ),
    zh: entry(
      '叶片人脸雕塑：纹理、颜色与细节审批',
      '带叶片与蝴蝶造型的人脸车间实拍，为近看涂饰纹理、色彩边界和突出细节提供参考。',
      [
        ['观察叶片造型与蝴蝶细节', '照片可见人脸侧面、周围外伸的叶片状造型、蝴蝶细节及绿色和灰色表面，车间环境仍清晰可见。这些描述不确认材料成分、具体角色、客户或竣工地点。'],
        ['约定纹理与近看外观', '新方案应审批主题图稿及人脸、叶片和蝴蝶的关系，用近照明确纹理与颜色边界，再约定样板和审批人。'],
        ['评估底座、搬运和游客接触', '规划新委托时，底座与外伸细节应一起评估，索取固定接口、包装保护和清洁通道资料。需要说明游客能否触碰；装饰外观不等于适合攀爬或其他互动用途。'],
      ],
      ['有权使用的主题图稿、侧面视图与整体尺寸。', '纹理、颜色参考及近看审批标准。', '底座接口、包装保护和游客接触方式。'],
      [['层叠叶片雕塑的纹理怎么选？', '在合适的光照和视线高度比对样板。从步道观察浮雕深度，并检查清洁工具能否触及深褶。'], ['叶片和蝴蝶能调整位置吗？', '在草图上标出重要叶片和开口，工作室可据主要观看角度调整间距和层次。']],
    ),
    ar: entry(
      'منحوتة وجه وأوراق: الملمس واللون والتفاصيل',
      'تقدم صورة الورشة لوجه محاط بأشكال أوراق وفراشات مرجعاً للملمس المطلي وحدود اللون والتفاصيل البارزة.',
      [
        ['فحص الأوراق وتفاصيل الفراشات', 'تُظهر الصورة وجهاً جانبياً تحيط به أشكال بارزة شبيهة بالأوراق وفراشات ومساحات خضراء ورمادية، مع ظهور الورشة. تصف هذه الملاحظات العمل دون تحديد التركيب المادي أو شخصية مسماة أو عميل أو موقع مكتمل.'],
        ['الاتفاق على الملمس والمظهر القريب', 'لعمل جديد، اعتمد الرسومات والعلاقة بين الوجه والأوراق والفراشات. استخدم المناظر القريبة لتحديد الملمس وحدود اللون ثم العينة والمعتمد.'],
        ['مراجعة القاعدة والمناولة والتلامس', 'يجب النظر إلى القاعدة والتفاصيل البارزة معاً للمشروع الجديد. اطلب واجهة التثبيت وحماية التغليف ووصول التنظيف.'],
      ],
      ['رسومات زخرفية مصرح بها ومناظر جانبية وأبعاد كلية.', 'مراجع ملمس ولون ومعايير اعتماد من قرب.', 'وصلة القاعدة وحماية التغليف وتلامس الزوار المقصود.'],
      [['كيف نختار ملمس الأوراق البارزة؟', 'قارنوا عينة على مستوى العين تحت الإضاءة المقترحة. راجعوا عمق النقش من الممر وإمكانية تنظيف الطيات.'], ['هل يمكن تغيير توزيع الأوراق والفراشات؟', 'حددوا الأوراق والفراغات المهمة على رسم مبدئي. نضبط المسافات والعمق وفق زاوية الرؤية الرئيسية.']],
    ),
    fr: entry(
      'Visage et feuilles sculptés : texture, couleur et détail',
      'Une photo d’atelier du visage entouré de feuilles et papillons permet d’examiner texture peinte, limites de couleur et saillies.',
      [
        ['Examiner feuilles et papillons', 'La photo montre un visage de profil entouré de formes en feuilles saillantes, de papillons et de zones vertes et grises, avec l’atelier visible. Ces observations n’identifient ni composition, personnage nommé, client ni lieu achevé.'],
        ['Convenir de la texture et de la vue proche', 'Pour une nouvelle interprétation, validez motifs et relations entre visage, feuilles et papillons. Les vues rapprochées définissent texture et limites de couleur avant échantillon et approbateur.'],
        ['Étudier base, manutention et contact', 'Considérez ensemble base et saillies pour une nouvelle commande. Demandez raccord de fixation, protection d’emballage et accès de nettoyage.'],
      ],
      ['Motifs autorisés, profils et dimensions générales.', 'Références de texture, couleur et critères de vue proche.', 'Interface de base, emballage et contact visiteur prévu.'],
      [['Comment choisir la texture des feuilles en relief ?', 'Regardez un échantillon à hauteur des yeux dans la lumière prévue. Vérifiez la lecture depuis l’allée et le nettoyage des plis.'], ['Peut-on modifier la disposition des feuilles et des papillons ?', 'Marquez les feuilles et les vides essentiels sur un croquis. Nous adapterons leur profondeur et leur espacement à la vue principale.']],
    ),
    es: entry(
      'Rostro y hojas: textura, color y detalle escultórico',
      'Una foto de taller de un rostro con hojas y mariposas permite examinar textura pintada, límites de color y detalles salientes.',
      [
        ['Inspeccionar hojas y mariposas', 'La foto muestra un rostro de perfil con formas salientes de hojas, mariposas y superficies verdes y grises, con taller visible.'],
        ['Acordar textura y apariencia cercana', 'Para una interpretación nueva, apruebe motivos y relación entre rostro, hojas y mariposas. Use vistas cercanas para textura y límites de color, luego muestra y aprobador.'],
        ['Revisar base, manipulación y contacto', 'Considere base y salientes juntos para un nuevo encargo. Solicite fijaciones, protección y acceso de limpieza.'],
      ],
      ['Motivos autorizados, perfiles y dimensiones generales.', 'Textura, colores y criterios de aprobación cercana.', 'Interfaz de base, embalaje y contacto previsto.'],
      [['¿Cómo escoger la textura para las hojas en relieve?', 'Compare una muestra a la altura de los ojos bajo la luz prevista. Revise el relieve desde el paseo y la limpieza de los pliegues.'], ['¿Se puede cambiar la composición de hojas y mariposas?', 'Marque en un boceto las hojas y los huecos principales. Podemos ajustar su profundidad y separación según la vista elegida.']],
    ),
    de: entry(
      'Blattgesicht-Skulptur: Textur, Farbe und Detail',
      'Ein Werkstattfoto des Gesichts mit Blattformen und Schmetterlingen zeigt bemalte Textur, Farbgrenzen und vorstehende Details.',
      [
        ['Blattformen und Schmetterlinge betrachten', 'Das Foto zeigt ein Gesichtsprofil mit vorstehenden Blattformen, Schmetterlingen sowie grünen und grauen Flächen in sichtbarer Werkstattumgebung. Die Beobachtungen belegen weder Materialzusammensetzung, benannte Figur, Kunde noch fertiggestellten Standort.'],
        ['Textur und Nahansicht vereinbaren', 'Geben Sie für neue Interpretationen Motivzeichnungen und das Verhältnis von Gesicht, Blättern und Schmetterlingen frei. Nahansichten bestimmen Textur und Farbgrenzen vor Musterfreigabe.'],
        ['Basis, Handhabung und Besucherkontakt prüfen', 'Betrachten Sie Basis und Vorsprünge beim neuen Auftrag gemeinsam. Fordern Sie Befestigungsschnittstelle, Verpackungsschutz und Reinigungszugang an.'],
      ],
      ['Autorisierte Motive, Profilansichten und Gesamtmaße.', 'Textur, Farben und Kriterien für die Nahansicht.', 'Basisschnittstelle, Verpackungsschutz und geplanter Kontakt.'],
      [['Wie wählen wir die Struktur der reliefierten Blätter?', 'Prüfen Sie ein Muster auf Augenhöhe im vorgesehenen Licht. Beurteilen Sie Tiefenwirkung und Zugang zur Reinigung aus Sicht des Weges.'], ['Lässt sich die Anordnung von Blättern und Schmetterlingen anpassen?', 'Markieren Sie wichtige Blätter und Öffnungen in einer Skizze. Wir entwickeln Abstand und Tiefe für die Hauptansicht.']],
    ),
  },
};
