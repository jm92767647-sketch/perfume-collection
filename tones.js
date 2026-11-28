/* Per-fragrance tone map, written from each scent's notes and character.
   Backgrounds, reading colours and the accents are chosen per fragrance and kept
   distinct from one another; the comment above each line is the reasoning. */
window.PERFUME_TONES = {
 /* Osmanthus           금목서의 햇살 — 살구빛 금색 바탕에 그린 만다린의 연한 초록 결 */
 'osmanthus':           {dark:false,ink:"#302c27",muted:"#756f66",accent:"#935e22",ramp:[[0.0,"#efe8df"],[0.1,"#efe8df"],[0.24,"#e8dece"],[0.4,"#e7dbc9"],[0.6,"#d5a56a"],[0.82,"#d7ddbd"],[1.0,"#faf9f7"]]},
 /* 724                 알데하이드의 세탁된 흰빛 — 스틸 블루 포인트 옆에 더 작은 금빛 */
 '724':                 {dark:false,ink:"#272c30",muted:"#666f75",accent:"#28567e",accent2:"#8a6a22",ramp:[[0.0,"#e7eaec"],[0.1,"#e7eaec"],[0.24,"#dadfe2"],[0.4,"#d6dbe0"],[0.6,"#84a9ca"],[0.78,"#d8b263"],[0.9,"#e6eaec"],[1.0,"#f8f9f9"]]},
 /* Lavande 31          라벤더의 몽환 — 어두운 블루 바이올렛 바탕에 레드 바이올렛이 포인트로 */
 'lavande-31':          {dark:true,ink:"#f3effa",muted:"#bcb0d2",accent:"#c79ad8",accent2:"#d98fc4",ramp:[[0.0,"#5a4489"],[0.1,"#5a4489"],[0.24,"#624a92"],[0.4,"#684e98"],[0.6,"#8e4a86"],[0.82,"#a9699f"],[1.0,"#c99ec4"]]},
 /* OUD satin mood      장미와 우드 — 검정에 가까운 와인빛, 바이올렛에서 앰버로 */
 'oud-satin-mood':      {dark:true,ink:"#f0efef",muted:"#ab9ea1",accent:"#d98ea1",ramp:[[0.0,"#14080c"],[0.3,"#30121c"],[0.58,"#6f2a3b"],[0.84,"#bc8f5c"],[1.0,"#ded8ce"]]},
 /* Pacific Chill       멘톨의 서늘함 — 아쿠아가 주 바탕, 망고의 주황이 유일한 포인트 */
 'pacific-chill':       {dark:false,ink:"#1e3032",muted:"#5c7577",accent:"#c2700f",accent2:"#17757a",ramp:[[0.0,"#a6dbd6"],[0.1,"#a6dbd6"],[0.24,"#97d3ce"],[0.4,"#90d0cb"],[0.56,"#f3a93c"],[0.72,"#6cc2bd"],[0.86,"#c6e6e1"],[1.0,"#f3faf9"]]},
 /* Fig Infusion        무화과 — 우윳빛 연두 바탕, 홍차와 샌달우드의 모래빛 결 */
 'fig-infusion':        {dark:false,ink:"#2d3027",muted:"#707566",accent:"#4b702c",ramp:[[0.0,"#e7ecdf"],[0.1,"#e7ecdf"],[0.24,"#dde4d0"],[0.4,"#dae2cc"],[0.6,"#99c270"],[0.82,"#dfd9c8"],[1.0,"#f8f9f7"]]},
 /* Awake               카페라떼 — 에스프레소의 갈색이 우유 거품의 크림색으로 풀리는 자리 */
 'awake':               {dark:false,ink:"#302b27",muted:"#756d66",accent:"#733d1f",accent2:"#937239",ramp:[[0.0,"#be9f83"],[0.12,"#be9f83"],[0.3,"#b8906e"],[0.52,"#704023"],[0.78,"#ece4d8"],[1.0,"#f7f5f3"]]},
 /* Intoxicated         모카와 시나몬 — 붉은 기가 도는 짙은 갈색, 바닐라로 풀림 */
 'intoxicated':         {dark:true,ink:"#f0efef",muted:"#aba19e",accent:"#d8907d",ramp:[[0.0,"#140908"],[0.3,"#301412"],[0.58,"#733026"],[0.84,"#ca8c4e"],[1.0,"#e3dbcf"]]},
 /* Médie               오렌지 나무 — 주황 바탕에 싱싱한 잔디빛 연두 하나만 포인트로 */
 'medie':               {dark:false,ink:"#302a22",muted:"#756a5c",accent:"#b1551b",accent2:"#4e8c2a",ramp:[[0.0,"#ecc69c"],[0.1,"#ecc69c"],[0.24,"#e8bb8a"],[0.38,"#e6b680"],[0.5,"#7dc24a"],[0.66,"#cfdca9"],[0.86,"#f2dcc2"],[1.0,"#fbf3e9"]]},
 /* Martinique          피냐 콜라다 — 맑은 하늘빛 바탕에 짙은 바다 파랑, 더 작게 거품의 우유빛 */
 'martinique':          {dark:false,ink:"#262d33",muted:"#647078",accent:"#255f93",accent2:"#8a8275",ramp:[[0.0,"#cfe1f2"],[0.12,"#cfe1f2"],[0.3,"#c3d9ee"],[0.5,"#2f6fa8"],[0.7,"#fbf7ee"],[0.86,"#e8f0f8"],[1.0,"#f6fafd"]]},
 /* Layton              청사과와 라벤더 — 땅거미의 인디고에 풋사과의 상큼한 초록, 바닐라의 금빛 */
 'layton':              {dark:false,ink:"#272930",muted:"#666a75",accent:"#2c3e84",accent2:"#4a752b",ramp:[[0.0,"#bdc3d3"],[0.12,"#bdc3d3"],[0.3,"#abb3c9"],[0.5,"#5e6da8"],[0.66,"#afd291"],[0.82,"#e1d8c1"],[1.0,"#f6f7f8"]]},
 /* Le Péché            검붉은 관능 — 와인빛 장미에 그을린 차콜이 포인트로 가라앉음 */
 'le-peche':            {dark:false,ink:"#302728",muted:"#756669",accent:"#80283a",accent2:"#3b3136",ramp:[[0.0,"#b5848c"],[0.12,"#b5848c"],[0.3,"#ae707a"],[0.52,"#933649"],[0.78,"#3b3136"],[1.0,"#e9e3e2"]]},
 /* Torino21            민트와 바질 — 한층 짙어진 테니스볼 옐로그린 바탕, 초록·노랑에 진초록을 작게 */
 'torino21':            {dark:false,ink:"#1f2714",muted:"#5a6446",accent:"#1f5c3a",accent2:"#2b7351",ramp:[[0.0,"#8a962c"],[0.1,"#8a962c"],[0.24,"#8f9c31"],[0.4,"#96a338"],[0.6,"#76c49d"],[0.72,"#1f5c3a"],[0.86,"#dfe3ad"],[1.0,"#eef2d6"]]},
 /* Imagination         흑차와 앰브록산 — 같은 톤을 유지하되 바탕에 색을 더한 따뜻한 그레이지 */
 'imagination':         {dark:false,ink:"#302c27",muted:"#756f66",accent:"#82502e",accent2:"#3b617d",ramp:[[0.0,"#dcd3c8"],[0.1,"#dcd3c8"],[0.24,"#d5cbbe"],[0.4,"#d1c7b9"],[0.6,"#b88461"],[0.82,"#c4cdd4"],[1.0,"#f3f1ee"]]},
 /* OUD silk mood       다마스크 로즈와 블루 캐모마일 — 분결 같은 연보라빛 회색 */
 'oud-silk-mood':       {dark:false,ink:"#30272b",muted:"#75666e",accent:"#7c4962",ramp:[[0.0,"#e8e3e6"],[0.1,"#e8e3e6"],[0.24,"#ded6da"],[0.4,"#dcd2d7"],[0.6,"#8fa2b7"],[0.82,"#e0d1d6"],[1.0,"#f8f7f8"]]},
 /* Herod               담뱃잎과 시나몬 — 깊은 자줏빛 어둠에서 담배의 금빛으로 */
 'herod':               {dark:true,ink:"#f0eff0",muted:"#ab9ea9",accent:"#d392ca",ramp:[[0.0,"#130912"],[0.3,"#2d152b"],[0.58,"#5f3057"],[0.84,"#c09854"],[1.0,"#dfd9cd"]]},
 /* Millésime Impérial  바다 — 소금기 어린 회청록, 아이리스와 금빛 우드 */
 'millesime-imperial':  {dark:false,ink:"#272e30",muted:"#667275",accent:"#2b6675",ramp:[[0.0,"#c2d2d6"],[0.12,"#c2d2d6"],[0.3,"#b0c6cc"],[0.52,"#64a3af"],[0.78,"#cbbb86"],[1.0,"#f5f7f7"]]},
 /* Colonia Essenza     수풀 — 짙은 숲 초록 포인트 옆에 더 작은 밝은 우유빛 */
 'colonia-essenza':     {dark:false,ink:"#283027",muted:"#687566",accent:"#23692f",accent2:"#8d8c74",ramp:[[0.0,"#dde8db"],[0.1,"#dde8db"],[0.24,"#cfe0cc"],[0.4,"#cadec7"],[0.6,"#3ba04c"],[0.74,"#fdfbf2"],[0.86,"#dfe8cf"],[1.0,"#f6f8f6"]]},
 /* Oud for Greatness   우드와 사프란 — 잉걸불 같은 주황, 라벤더의 차가운 연기 */
 'oud-for-greatness':   {dark:true,ink:"#f0f0ef",muted:"#aba59e",accent:"#dbad78",ramp:[[0.0,"#120d07"],[0.3,"#2f2010"],[0.58,"#774c22"],[0.84,"#7c668f"],[1.0,"#e2dacd"]]},
 /* Naxos               꿀과 담뱃잎 — 금빛 꿀 옆에 자연스럽게 어울리는 작은 플럼 */
 'naxos':               {dark:true,ink:"#f0f0ef",muted:"#aba89e",accent:"#ddc576",accent2:"#a583b4",ramp:[[0.0,"#141108"],[0.3,"#2f2913"],[0.56,"#7e6926"],[0.7,"#5d4066"],[0.84,"#d2a956"],[1.0,"#e5e1d2"]]}
};
