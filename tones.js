/* Per-fragrance tone map, written from each scent's notes and character.
   Backgrounds, reading colours and the accents are chosen per fragrance and kept
   distinct from one another; the comment above each line is the reasoning. */
window.PERFUME_TONES = {
 /* Osmanthus           금목서의 햇살 — 살구빛 금색 바탕에 그린 만다린의 연한 초록 결 */
 'osmanthus':           {dark:false,ink:"#302c27",muted:"#756f66",accent:"#935e22",ramp:[[0.0,"#efe8df"],[0.1,"#efe8df"],[0.24,"#e8dece"],[0.4,"#e7dbc9"],[0.6,"#d5a56a"],[0.82,"#d7ddbd"],[1.0,"#faf9f7"]]},
 /* 724                 알데하이드의 세탁된 흰빛 — 차가운 블루 결 위로 창을 넘어온 환한 빛 */
 '724':                 {dark:false,ink:"#272c30",muted:"#666f75",accent:"#28567e",ramp:[[0.0,"#e8ecee"],[0.1,"#e8ecee"],[0.24,"#dbe0e5"],[0.4,"#d6dde2"],[0.56,"#77a3ca"],[0.72,"#f4f3ef"],[0.86,"#e2e7e9"],[1.0,"#fefefd"]]},
 /* Lavande 31          라벤더의 몽환 — 연보라에서 분홍 안개로 번지는 두 겹의 빛 */
 'lavande-31':          {dark:false,ink:"#2c2730",muted:"#6f6675",accent:"#63348c",accent2:"#90477a",ramp:[[0.0,"#e8e1ed"],[0.1,"#e8e1ed"],[0.24,"#ddd2e5"],[0.4,"#dacde3"],[0.6,"#9b75c7"],[0.82,"#e1cedb"],[1.0,"#faf9fb"]]},
 /* OUD satin mood      장미와 우드 — 검정에 가까운 와인빛, 바이올렛에서 앰버로 */
 'oud-satin-mood':      {dark:true,ink:"#f0efef",muted:"#ab9ea1",accent:"#d98ea1",ramp:[[0.0,"#14080c"],[0.3,"#30121c"],[0.58,"#6f2a3b"],[0.84,"#bc8f5c"],[1.0,"#ded8ce"]]},
 /* Pacific Chill       얼음 — 창백한 아쿠아에 블랙커런트의 찬 푸른빛, 페퍼민트의 결 */
 'pacific-chill':       {dark:false,ink:"#272f30",muted:"#667475",accent:"#24747a",accent2:"#326197",ramp:[[0.0,"#e4eff0"],[0.1,"#e4eff0"],[0.24,"#d5e7e8"],[0.4,"#d0e5e6"],[0.56,"#76cec8"],[0.72,"#a7bcd5"],[0.86,"#d1e6db"],[1.0,"#fafbfb"]]},
 /* Fig Infusion        무화과 — 우윳빛 연두 바탕, 홍차와 샌달우드의 모래빛 결 */
 'fig-infusion':        {dark:false,ink:"#2d3027",muted:"#707566",accent:"#4b702c",ramp:[[0.0,"#e7ecdf"],[0.1,"#e7ecdf"],[0.24,"#dde4d0"],[0.4,"#dae2cc"],[0.6,"#99c270"],[0.82,"#dfd9c8"],[1.0,"#f8f9f7"]]},
 /* Awake               카페라떼 — 에스프레소의 갈색이 우유 거품의 크림색으로 풀리는 자리 */
 'awake':               {dark:false,ink:"#302b27",muted:"#756d66",accent:"#733d1f",accent2:"#937239",ramp:[[0.0,"#be9f83"],[0.12,"#be9f83"],[0.3,"#b8906e"],[0.52,"#704023"],[0.78,"#ece4d8"],[1.0,"#f7f5f3"]]},
 /* Intoxicated         모카와 시나몬 — 붉은 기가 도는 짙은 갈색, 바닐라로 풀림 */
 'intoxicated':         {dark:true,ink:"#f0efef",muted:"#aba19e",accent:"#d8907d",ramp:[[0.0,"#140908"],[0.3,"#301412"],[0.58,"#733026"],[0.84,"#ca8c4e"],[1.0,"#e3dbcf"]]},
 /* Médie               오렌지 나무 — 잎사귀의 짙은 초록 그늘과 가지에 달린 오렌지 */
 'medie':               {dark:false,ink:"#303027",muted:"#757566",accent:"#8d552a",accent2:"#387138",ramp:[[0.0,"#e1e1dc"],[0.1,"#e1e1dc"],[0.24,"#d7d7cf"],[0.4,"#d4d4cb"],[0.56,"#77ac77"],[0.72,"#d6b08f"],[0.86,"#e7e6cf"],[1.0,"#f8f8f7"]]},
 /* Martinique          피냐 콜라다 — 코코넛 크림빛 바탕에 파인애플과 럼, 사탕수수 잎 */
 'martinique':          {dark:false,ink:"#302d27",muted:"#757166",accent:"#835725",accent2:"#4d7632",ramp:[[0.0,"#dcd3bc"],[0.12,"#dcd3bc"],[0.3,"#d4c8a8"],[0.5,"#b08038"],[0.66,"#dcd39b"],[0.82,"#99b983"],[1.0,"#f4f3ee"]]},
 /* Layton              청사과와 라벤더 — 땅거미의 인디고에 풋사과의 상큼한 초록, 바닐라의 금빛 */
 'layton':              {dark:false,ink:"#272930",muted:"#666a75",accent:"#2c3e84",accent2:"#4a752b",ramp:[[0.0,"#bdc3d3"],[0.12,"#bdc3d3"],[0.3,"#abb3c9"],[0.5,"#5e6da8"],[0.66,"#afd291"],[0.82,"#e1d8c1"],[1.0,"#f6f7f8"]]},
 /* Le Péché            검붉은 관능 — 짙은 와인빛 장미가 파출리의 어둠으로 가라앉음 */
 'le-peche':            {dark:false,ink:"#302728",muted:"#756669",accent:"#80283a",ramp:[[0.0,"#b5848c"],[0.12,"#b5848c"],[0.3,"#ae707a"],[0.52,"#933649"],[0.78,"#6e4838"],[1.0,"#e9e3e2"]]},
 /* Torino21            민트와 바질 — 서늘한 초록 바탕에 레몬의 노란 결 */
 'torino21':            {dark:false,ink:"#27302b",muted:"#66756d",accent:"#2b7351",ramp:[[0.0,"#e3ede8"],[0.1,"#e3ede8"],[0.24,"#d5e4dc"],[0.4,"#d0e2d9"],[0.6,"#76c49d"],[0.82,"#e0e1b7"],[1.0,"#f8f9f8"]]},
 /* Imagination         흑차와 앰브록산 — 따뜻한 종이빛에 차갑게 식은 회청색이 교차하는 대비 */
 'imagination':         {dark:false,ink:"#302c27",muted:"#756f66",accent:"#82502e",accent2:"#3b617d",ramp:[[0.0,"#e7e5e2"],[0.1,"#e7e5e2"],[0.24,"#dddad5"],[0.4,"#dad6d1"],[0.6,"#b88461"],[0.82,"#c4cdd4"],[1.0,"#fafaf9"]]},
 /* OUD silk mood       다마스크 로즈와 블루 캐모마일 — 분결 같은 연보라빛 회색 */
 'oud-silk-mood':       {dark:false,ink:"#30272b",muted:"#75666e",accent:"#7c4962",ramp:[[0.0,"#e8e3e6"],[0.1,"#e8e3e6"],[0.24,"#ded6da"],[0.4,"#dcd2d7"],[0.6,"#8fa2b7"],[0.82,"#e0d1d6"],[1.0,"#f8f7f8"]]},
 /* Herod               담뱃잎과 시나몬 — 깊은 자줏빛 어둠에서 담배의 금빛으로 */
 'herod':               {dark:true,ink:"#f0eff0",muted:"#ab9ea9",accent:"#d392ca",ramp:[[0.0,"#130912"],[0.3,"#2d152b"],[0.58,"#5f3057"],[0.84,"#c09854"],[1.0,"#dfd9cd"]]},
 /* Millésime Impérial  바다 — 소금기 어린 회청록, 아이리스와 금빛 우드 */
 'millesime-imperial':  {dark:false,ink:"#272e30",muted:"#667275",accent:"#2b6675",ramp:[[0.0,"#c2d2d6"],[0.12,"#c2d2d6"],[0.3,"#b0c6cc"],[0.52,"#64a3af"],[0.78,"#cbbb86"],[1.0,"#f5f7f7"]]},
 /* Colonia Essenza     수풀 — 짙은 숲 초록 그늘에 로즈마리와 네롤리의 밝은 잎 */
 'colonia-essenza':     {dark:false,ink:"#283027",muted:"#687566",accent:"#23692f",accent2:"#607731",ramp:[[0.0,"#dde8db"],[0.1,"#dde8db"],[0.24,"#cfe0cc"],[0.4,"#cadec7"],[0.6,"#3ba04c"],[0.82,"#c2d19f"],[1.0,"#f6f8f6"]]},
 /* Oud for Greatness   우드와 사프란 — 잉걸불 같은 주황, 라벤더의 차가운 연기 */
 'oud-for-greatness':   {dark:true,ink:"#f0f0ef",muted:"#aba59e",accent:"#dbad78",ramp:[[0.0,"#120d07"],[0.3,"#2f2010"],[0.58,"#774c22"],[0.84,"#7c668f"],[1.0,"#e2dacd"]]},
 /* Naxos               꿀과 담뱃잎 — 어두운 바탕에 녹아내리는 금빛 꿀 */
 'naxos':               {dark:true,ink:"#f0f0ef",muted:"#aba89e",accent:"#ddc576",ramp:[[0.0,"#141108"],[0.3,"#2f2913"],[0.58,"#7e6926"],[0.84,"#d2a956"],[1.0,"#e5e1d2"]]}
};
