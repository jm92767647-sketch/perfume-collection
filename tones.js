/* Per-fragrance tone map, written from each scent's notes and character.
   Backgrounds, reading colours and the accents are chosen per fragrance and kept
   distinct from one another; the comment above each line is the reasoning. */
window.PERFUME_TONES = {
 /* Osmanthus           금목서의 햇살 — 햇빛의 금색과 주황이 반반, 끝에 만다린의 연한 초록 */
 'osmanthus':           {dark:false,ink:"#302c27",muted:"#756f66",accent:"#935e22",accent2:"#b35b14",ramp:[[0.0,"#efe8df"],[0.1,"#efe8df"],[0.24,"#e8dece"],[0.38,"#e7dbc9"],[0.46,"#f5cf5e"],[0.58,"#e8832c"],[0.82,"#d7ddbd"],[1.0,"#faf9f7"]]},
 /* 724                 알데하이드의 세탁된 흰빛 — 스틸 블루와 금빛이 나란히 함께 흐름 */
 '724':                 {dark:false,ink:"#272c30",muted:"#666f75",accent:"#28567e",accent2:"#a8862c",ramp:[[0.0,"#e7eaec"],[0.1,"#e7eaec"],[0.24,"#dadfe2"],[0.38,"#d6dbe0"],[0.46,"#84a9ca"],[0.58,"#f7dc8c"],[0.76,"#e6eaec"],[1.0,"#f8f9f9"]]},
 /* Lavande 31          라벤더의 몽환 — 연보라 바탕에 블루 바이올렛과 레드 바이올렛 두 포인트 */
 'lavande-31':          {dark:false,ink:"#2b2130",muted:"#6b5f75",accent:"#5a4489",accent2:"#8e4a86",ramp:[[0.0,"#d4c6eb"],[0.1,"#d4c6eb"],[0.24,"#cdbde7"],[0.38,"#c9b8e5"],[0.48,"#5a4489"],[0.6,"#8e4a86"],[0.78,"#bfa0cf"],[1.0,"#e3d6ef"]]},
 /* OUD satin mood      장미와 우드 — 검정에 가까운 와인빛, 바이올렛에서 앰버로 */
 'oud-satin-mood':      {dark:true,ink:"#f0efef",muted:"#ab9ea1",accent:"#d98ea1",ramp:[[0.0,"#14080c"],[0.3,"#30121c"],[0.58,"#6f2a3b"],[0.84,"#bc8f5c"],[1.0,"#ded8ce"]]},
 /* Pacific Chill       멘톨의 서늘함 — 아쿠아 바탕에 망고와 수박이 같은 폭으로 */
 'pacific-chill':       {dark:false,ink:"#1e3032",muted:"#5c7577",accent:"#c2700f",accent2:"#c23a52",ramp:[[0.0,"#a6dbd6"],[0.1,"#a6dbd6"],[0.24,"#97d3ce"],[0.38,"#90d0cb"],[0.46,"#f3a93c"],[0.58,"#f4717f"],[0.74,"#a9ddd8"],[0.88,"#cfeae6"],[1.0,"#f3faf9"]]},
 /* Fig Infusion       무화과 — 잎사귀 초록 바탕에, 아주 조금 비치는 무화과 속살빛 */
 'fig-infusion':        {dark:false,ink:"#2d3027",muted:"#707566",accent:"#4b702c",accent2:"#8e3351",ramp:[[0.0,"#e7ecdf"],[0.1,"#e7ecdf"],[0.24,"#dde4d0"],[0.4,"#dae2cc"],[0.52,"#99c270"],[0.62,"#b0486a"],[0.78,"#e3dccb"],[1.0,"#f8f9f7"]]},
 /* Awake               커피 — 크림빛 흰 포인트를 앞에, 그 뒤로 짙은 커피색이 넓게 */
 'awake':               {dark:false,ink:"#302b27",muted:"#756d66",accent:"#4a2a18",accent2:"#937239",ramp:[[0.0,"#ad8a6a"],[0.12,"#ad8a6a"],[0.3,"#a67e5c"],[0.4,"#fffdf6"],[0.52,"#4a2a18"],[0.66,"#4a2a18"],[0.82,"#e7dccb"],[1.0,"#f7f5f3"]]},
 /* Intoxicated         붉은 취기 — 포인트와 톤을 맞춘 테라코타 바탕에 금빛과 잎 초록 */
 'intoxicated':         {dark:true,ink:"#f7f2ee",muted:"#e0c3b5",accent:"#e8c88e",accent2:"#9dbd52",ramp:[[0.0,"#a2604a"],[0.1,"#a2604a"],[0.24,"#9c5a45"],[0.38,"#985742"],[0.46,"#e3bd7e"],[0.58,"#86a53e"],[0.8,"#c98f6f"],[1.0,"#e8ddd2"]]},
 /* Médie               오렌지 나무 — 껍질의 진주황을 넓게, 잎사귀 초록을 그 뒤에 */
 'medie':               {dark:false,ink:"#302a22",muted:"#756a5c",accent:"#c2510f",accent2:"#5c7a22",ramp:[[0.0,"#ecc69c"],[0.1,"#ecc69c"],[0.24,"#e8bb8a"],[0.36,"#e6b680"],[0.42,"#c2510f"],[0.52,"#c2510f"],[0.6,"#86a53e"],[0.78,"#e9bb94"],[0.9,"#f4e0c6"],[1.0,"#fbf3e9"]]},
 /* Martinique          피냐 콜라다 — 연한 파인애플 바탕에 잎의 초록과 짙은 주황이 반반 */
 'martinique':          {dark:false,ink:"#2e2f1f",muted:"#6e7055",accent:"#4b702c",accent2:"#b55c13",ramp:[[0.0,"#f0e3aa"],[0.12,"#f0e3aa"],[0.3,"#ecdd9c"],[0.46,"#99c270"],[0.58,"#d26f1c"],[0.8,"#e8e3c6"],[1.0,"#f8f6ea"]]},
 /* Layton              청사과와 라벤더 — 땅거미의 인디고에 풋사과의 상큼한 초록, 바닐라의 금빛 */
 'layton':              {dark:false,ink:"#272930",muted:"#666a75",accent:"#2c3e84",accent2:"#4a752b",ramp:[[0.0,"#bdc3d3"],[0.12,"#bdc3d3"],[0.3,"#abb3c9"],[0.5,"#5e6da8"],[0.66,"#afd291"],[0.82,"#e1d8c1"],[1.0,"#f6f7f8"]]},
 /* Le Péché            검붉은 관능 — 와인빛 장미에 그을린 차콜이 포인트로 가라앉음 */
 'le-peche':            {dark:false,ink:"#302728",muted:"#756669",accent:"#80283a",accent2:"#3b3136",ramp:[[0.0,"#b5848c"],[0.12,"#b5848c"],[0.3,"#ae707a"],[0.46,"#933649"],[0.58,"#3b3136"],[0.78,"#c4a8ac"],[1.0,"#e9e3e2"]]},
 /* Torino21            민트와 바질 — 거의 흰빛에 가까운 옐로그린 바탕, 민트와 테니스볼이 같은 폭으로 */
 'torino21':            {dark:false,ink:"#23281a",muted:"#5f6650",accent:"#1f5c3a",accent2:"#2b7351",ramp:[[0.0,"#eaf1c3"],[0.1,"#eaf1c3"],[0.24,"#e4edb6"],[0.38,"#e1ebb0"],[0.46,"#76c49d"],[0.58,"#e3ff68"],[0.72,"#1f5c3a"],[0.86,"#eaf0bf"],[1.0,"#f4f8e2"]]},
 /* Imagination         흑차와 앰브록산 — 그레이지 바탕에 테라코타와 하늘색이 함께 움직임 */
 'imagination':         {dark:false,ink:"#302c27",muted:"#756f66",accent:"#82502e",accent2:"#3b617d",ramp:[[0.0,"#cfc1ae"],[0.1,"#cfc1ae"],[0.24,"#c8b9a4"],[0.38,"#c4b49e"],[0.46,"#b88461"],[0.58,"#a9c6dd"],[0.76,"#ddd6cc"],[1.0,"#efebe5"]]},
 /* OUD silk mood       다마스크 로즈와 블루 캐모마일 — 분결 같은 연보라빛 회색 */
 'oud-silk-mood':       {dark:false,ink:"#30272b",muted:"#75666e",accent:"#7c4962",ramp:[[0.0,"#e8e3e6"],[0.1,"#e8e3e6"],[0.24,"#ded6da"],[0.4,"#dcd2d7"],[0.6,"#8fa2b7"],[0.82,"#e0d1d6"],[1.0,"#f8f7f8"]]},
 /* Herod               시나몬과 바닐라 — 보랏빛 바탕에 검붉은 체리와 깊은 어둠이 반반 */
 'herod':               {dark:true,ink:"#f0eff0",muted:"#c9a9c3",accent:"#c05a70",accent2:"#8e5a82",ramp:[[0.0,"#5f3057"],[0.1,"#5f3057"],[0.24,"#5a2d52"],[0.38,"#582c50"],[0.46,"#6d1127"],[0.58,"#170b16"],[0.8,"#8e5a82"],[1.0,"#dfd9cd"]]},
 /* Millésime Impérial  바다 — 소금기 어린 회청록, 아이리스와 금빛 우드 */
 'millesime-imperial':  {dark:false,ink:"#272e30",muted:"#667275",accent:"#2b6675",accent2:"#8a7a45",ramp:[[0.0,"#c2d2d6"],[0.12,"#c2d2d6"],[0.3,"#b0c6cc"],[0.46,"#64a3af"],[0.58,"#cbbb86"],[0.78,"#dfe6e6"],[1.0,"#f5f7f7"]]},
 /* Colonia Essenza     수풀 — 세이지 바탕에 숲 초록, 그 옆에 마티니크와 같은 폭의 흰빛 */
 'colonia-essenza':     {dark:false,ink:"#20301f",muted:"#5d7059",accent:"#23692f",accent2:"#8d8c74",ramp:[[0.0,"#b4cbae"],[0.1,"#b4cbae"],[0.24,"#abc4a5"],[0.3,"#a6c0a0"],[0.4,"#3ba04c"],[0.52,"#fffdf6"],[0.66,"#fffdf6"],[0.82,"#e4efde"],[1.0,"#f2f7f0"]]},
 /* Oud for Greatness   우드와 사프란 — 잉걸불 같은 주황, 라벤더의 차가운 연기 */
 'oud-for-greatness':   {dark:true,ink:"#f0f0ef",muted:"#aba59e",accent:"#dbad78",ramp:[[0.0,"#120d07"],[0.3,"#2f2010"],[0.58,"#774c22"],[0.84,"#7c668f"],[1.0,"#e2dacd"]]},
 /* Naxos               꿀과 담뱃잎 — 금빛 꿀과 플럼이 같은 폭으로 나란히 흐름 */
 'naxos':               {dark:true,ink:"#f0f0ef",muted:"#aba89e",accent:"#ddc576",accent2:"#a583b4",ramp:[[0.0,"#141108"],[0.3,"#2f2913"],[0.46,"#d2a956"],[0.58,"#7b4f86"],[0.76,"#c7ab74"],[1.0,"#e5e1d2"]]}
};
