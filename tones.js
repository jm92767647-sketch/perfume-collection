/* Per-fragrance tone map, written from each scent's notes and character.
   Backgrounds, reading colours and the accent are chosen per fragrance and kept
   distinct from one another; see README for the reasoning behind each. */
window.PERFUME_TONES = {
 /* Osmanthus           금목서의 햇살 — 살구빛 금색 바탕에 그린 만다린의 연한 초록 결 */
 'osmanthus':           {dark:false,ink:"#302c27",muted:"#756f66",accent:"#935e22",ramp:[[0.0,"#efe8df"],[0.1,"#efe8df"],[0.24,"#e8dece"],[0.4,"#e7dbc9"],[0.6,"#d5a56a"],[0.82,"#d7ddbd"],[1.0,"#faf9f7"]]},
 /* 724                 알데하이드의 세탁된 흰빛 — 차가운 화이트 바탕에 스틸 블루 결 */
 '724':                 {dark:false,ink:"#272c30",muted:"#666f75",accent:"#28567e",ramp:[[0.0,"#e7eaec"],[0.1,"#e7eaec"],[0.24,"#dadfe2"],[0.4,"#d6dbe0"],[0.6,"#84a9ca"],[0.82,"#d7dee2"],[1.0,"#f8f9f9"]]},
 /* Lavande 31          라벤더 — 연보라 바탕에 네롤리·앰버의 따뜻한 잔광 */
 'lavande-31':          {dark:false,ink:"#2c2730",muted:"#6e6675",accent:"#62368a",ramp:[[0.0,"#e7e1ec"],[0.1,"#e7e1ec"],[0.24,"#dcd2e4"],[0.4,"#d9cee2"],[0.6,"#a480c3"],[0.82,"#ded7ca"],[1.0,"#f9f8f9"]]},
 /* OUD satin mood      장미와 우드 — 검정에 가까운 와인빛, 바이올렛에서 앰버로 */
 'oud-satin-mood':      {dark:true,ink:"#f0efef",muted:"#ab9ea1",accent:"#d98ea1",ramp:[[0.0,"#14080c"],[0.3,"#30121c"],[0.58,"#6f2a3b"],[0.84,"#bc8f5c"],[1.0,"#ded8ce"]]},
 /* Pacific Chill       얼음 — 창백한 아쿠아 바탕에 페퍼민트의 찬 결 */
 'pacific-chill':       {dark:false,ink:"#273030",muted:"#667575",accent:"#27757a",ramp:[[0.0,"#e4eeee"],[0.1,"#e4eeee"],[0.24,"#d6e6e6"],[0.4,"#d1e4e4"],[0.6,"#82ccca"],[0.82,"#cbe1d6"],[1.0,"#f8f9f9"]]},
 /* Fig Infusion        무화과 — 우윳빛 연두 바탕, 홍차와 샌달우드의 모래빛 결 */
 'fig-infusion':        {dark:false,ink:"#2d3027",muted:"#707566",accent:"#4b702c",ramp:[[0.0,"#e7ecdf"],[0.1,"#e7ecdf"],[0.24,"#dde4d0"],[0.4,"#dae2cc"],[0.6,"#99c270"],[0.82,"#dfd9c8"],[1.0,"#f8f9f7"]]},
 /* Awake               에스프레소 — 거의 검은 로스팅 갈색에 레몬·카다멈의 찬 섬광 */
 'awake':               {dark:true,ink:"#f0f0ef",muted:"#abaa9e",accent:"#d3cd9c",ramp:[[0.0,"#0f0a08"],[0.3,"#291a15"],[0.58,"#543d31"],[0.84,"#beab60"],[1.0,"#dedbcf"]]},
 /* Intoxicated         모카와 시나몬 — 붉은 기가 도는 짙은 갈색, 바닐라로 풀림 */
 'intoxicated':         {dark:true,ink:"#f0efef",muted:"#aba19e",accent:"#d8907d",ramp:[[0.0,"#140908"],[0.3,"#301412"],[0.58,"#733026"],[0.84,"#ca8c4e"],[1.0,"#e3dbcf"]]},
 /* Médie               쓴 자몽 — 사이프러스·인센스의 잿빛 초록 위에 시트러스 섬광 */
 'medie':               {dark:false,ink:"#302f27",muted:"#757466",accent:"#79772f",ramp:[[0.0,"#dededa"],[0.1,"#dededa"],[0.24,"#d3d3cd"],[0.4,"#d0d0ca"],[0.6,"#74aa7b"],[0.82,"#dddab0"],[1.0,"#f8f8f6"]]},
 /* Martinique          럼과 담뱃잎 — 사탕수수의 초록에서 호박빛 럼, 그을린 흙으로 */
 'martinique':          {dark:false,ink:"#302c27",muted:"#756f66",accent:"#835125",ramp:[[0.0,"#d6c6ae"],[0.12,"#d6c6ae"],[0.3,"#cfb998"],[0.52,"#b27538"],[0.78,"#8aad71"],[1.0,"#f1eee9"]]},
 /* Layton              사과와 라벤더 — 땅거미의 인디고 바탕에 바닐라의 금빛 */
 'layton':              {dark:false,ink:"#272930",muted:"#666a75",accent:"#2c3e84",ramp:[[0.0,"#bdc3d3"],[0.12,"#bdc3d3"],[0.3,"#abb3c9"],[0.52,"#616fa8"],[0.78,"#d0c39c"],[1.0,"#f5f6f7"]]},
 /* Le Péché            오스만투스와 히비스커스 — 어스름한 장미빛, 파출리의 그늘 */
 'le-peche':            {dark:false,ink:"#302728",muted:"#756669",accent:"#7b2d3d",ramp:[[0.0,"#d1bbbe"],[0.12,"#d1bbbe"],[0.3,"#c7a9ae"],[0.52,"#ae4e5e"],[0.78,"#875e42"],[1.0,"#f3f0ef"]]},
 /* Torino21            민트와 바질 — 서늘한 초록 바탕에 레몬의 노란 결 */
 'torino21':            {dark:false,ink:"#27302b",muted:"#66756d",accent:"#2b7351",ramp:[[0.0,"#e3ede8"],[0.1,"#e3ede8"],[0.24,"#d5e4dc"],[0.4,"#d0e2d9"],[0.6,"#76c49d"],[0.82,"#e0e1b7"],[1.0,"#f8f9f8"]]},
 /* Imagination         비누처럼 맑은 시트러스와 흑차 — 거의 중성에 가까운 따뜻한 회백색 */
 'imagination':         {dark:false,ink:"#302d27",muted:"#757166",accent:"#74654e",ramp:[[0.0,"#e9e8e5"],[0.1,"#e9e8e5"],[0.24,"#deddd8"],[0.4,"#dbdad5"],[0.6,"#bc9d7d"],[0.82,"#e1ddce"],[1.0,"#f9f9f8"]]},
 /* OUD silk mood       다마스크 로즈와 블루 캐모마일 — 분결 같은 연보라빛 회색 */
 'oud-silk-mood':       {dark:false,ink:"#30272b",muted:"#75666e",accent:"#7c4962",ramp:[[0.0,"#e8e3e6"],[0.1,"#e8e3e6"],[0.24,"#ded6da"],[0.4,"#dcd2d7"],[0.6,"#8fa2b7"],[0.82,"#e0d1d6"],[1.0,"#f8f7f8"]]},
 /* Herod               담뱃잎과 시나몬 — 깊은 자줏빛 어둠에서 담배의 금빛으로 */
 'herod':               {dark:true,ink:"#f0eff0",muted:"#ab9ea9",accent:"#d392ca",ramp:[[0.0,"#130912"],[0.3,"#2d152b"],[0.58,"#5f3057"],[0.84,"#c09854"],[1.0,"#dfd9cd"]]},
 /* Millésime Impérial  바다 — 소금기 어린 회청록, 아이리스와 금빛 우드 */
 'millesime-imperial':  {dark:false,ink:"#272e30",muted:"#667275",accent:"#2b6675",ramp:[[0.0,"#c2d2d6"],[0.12,"#c2d2d6"],[0.3,"#b0c6cc"],[0.52,"#64a3af"],[0.78,"#cbbb86"],[1.0,"#f5f7f7"]]},
 /* Colonia Essenza     콜로뉴 — 거의 흰 초록 바탕에 네롤리의 흰 금빛 */
 'colonia-essenza':     {dark:false,ink:"#293027",muted:"#6a7566",accent:"#3b6d43",ramp:[[0.0,"#e9eee7"],[0.1,"#e9eee7"],[0.24,"#dce5d9"],[0.4,"#d8e3d5"],[0.6,"#97c18d"],[0.82,"#e5e2d2"],[1.0,"#f9faf9"]]},
 /* Oud for Greatness   우드와 사프란 — 잉걸불 같은 주황, 라벤더의 차가운 연기 */
 'oud-for-greatness':   {dark:true,ink:"#f0f0ef",muted:"#aba59e",accent:"#dbad78",ramp:[[0.0,"#120d07"],[0.3,"#2f2010"],[0.58,"#774c22"],[0.84,"#7c668f"],[1.0,"#e2dacd"]]},
 /* Naxos               꿀과 담뱃잎 — 어두운 바탕에 녹아내리는 금빛 꿀 */
 'naxos':               {dark:true,ink:"#f0f0ef",muted:"#aba89e",accent:"#ddc576",ramp:[[0.0,"#141108"],[0.3,"#2f2913"],[0.58,"#7e6926"],[0.84,"#d2a956"],[1.0,"#e5e1d2"]]}
};
