/* Per-fragrance tone map: hues come from each perfume's original palette; only the
   value and chroma distribution were recomputed, plus a reading colour set. */
window.PERFUME_TONES = {
 'osmanthus':         {dark:false,ink:"#2f2f27",muted:"#747567",accent:"#6f7437",ramp:[[0.0,"#e0ded6"],[0.1,"#e0ded6"],[0.24,"#d9d4c6"],[0.4,"#d8d3c2"],[0.6,"#959a65"],[0.82,"#e3ddcf"],[1.0,"#f9f9f8"]]},
 '724':               {dark:false,ink:"#272c2f",muted:"#676f75",accent:"#2c5b7e",ramp:[[0.0,"#dddcd2"],[0.1,"#dddcd2"],[0.24,"#d6d4c2"],[0.4,"#d5d2be"],[0.6,"#7c9cb5"],[0.82,"#d8dcd6"],[1.0,"#f9f9f8"]]},
 'lavande-31':        {dark:false,ink:"#2c272f",muted:"#6e6775",accent:"#592289",ramp:[[0.0,"#dfdbe4"],[0.1,"#dfdbe4"],[0.24,"#d3cbdd"],[0.4,"#d0c7db"],[0.6,"#8f789e"],[0.82,"#d9cfe3"],[1.0,"#f9f8f9"]]},
 'oud-satin-mood':    {dark:true,ink:"#eeeeef",muted:"#9fa4aa",accent:"#8fb1d9",ramp:[[0.0,"#060b11"],[0.22,"#2b1720"],[0.44,"#593942"],[0.66,"#816f92"],[1.0,"#ccc9cf"]]},
 'pacific-chill':     {dark:false,ink:"#2c2f27",muted:"#6f7567",accent:"#5b7a30",ramp:[[0.0,"#d8e0d6"],[0.1,"#d8e0d6"],[0.24,"#c9d9c6"],[0.4,"#c6d8c2"],[0.6,"#638777"],[0.82,"#dae0d1"],[1.0,"#f9f9f8"]]},
 'fig-infusion':      {dark:false,ink:"#272f2b",muted:"#67756d",accent:"#387254",ramp:[[0.0,"#dddcd2"],[0.1,"#dddcd2"],[0.24,"#d6d4c2"],[0.4,"#d5d2be"],[0.6,"#638774"],[0.82,"#e3decf"],[1.0,"#f9f9f8"]]},
 'awake':             {dark:true,ink:"#efefee",muted:"#aaa69f",accent:"#d4bb93",ramp:[[0.0,"#100c09"],[0.293,"#372d22"],[0.587,"#816c4b"],[1.0,"#d1cdc7"]]},
 'intoxicated':       {dark:true,ink:"#efefee",muted:"#aaa79f",accent:"#dec58a",ramp:[[0.0,"#100c09"],[0.293,"#452914"],[0.587,"#957937"],[1.0,"#d1cec7"]]},
 'medie':             {dark:false,ink:"#2d2f27",muted:"#717567",accent:"#647733",ramp:[[0.0,"#e9e7e2"],[0.1,"#e9e7e2"],[0.24,"#e1ded3"],[0.4,"#e0dccf"],[0.6,"#9dac79"],[0.82,"#d2c2b2"],[1.0,"#f9f9f8"]]},
 'martinique':        {dark:false,ink:"#272d2f",muted:"#677075",accent:"#31617a",ramp:[[0.0,"#ebeef0"],[0.1,"#ebeef0"],[0.24,"#dce4e8"],[0.4,"#d8e1e6"],[0.6,"#cbad8f"],[0.82,"#d0dacc"],[1.0,"#f8f9f8"]]},
 'layton':            {dark:false,ink:"#272d2f",muted:"#677075",accent:"#286683",ramp:[[0.0,"#ebeef0"],[0.1,"#ebeef0"],[0.24,"#dce4e8"],[0.4,"#d8e2e6"],[0.6,"#6a8778"],[0.82,"#cbc4a6"],[1.0,"#f9f9f8"]]},
 'le-peche':          {dark:false,ink:"#2f272b",muted:"#75676d",accent:"#723855",ramp:[[0.0,"#f0edeb"],[0.1,"#f0edeb"],[0.24,"#e8e1dc"],[0.4,"#e6ded8"],[0.6,"#8b5f75"],[0.82,"#bea7ae"],[1.0,"#f9f8f9"]]},
 'torino21':          {dark:false,ink:"#272f2c",muted:"#677570",accent:"#36755e",ramp:[[0.0,"#d6e0dd"],[0.1,"#d6e0dd"],[0.24,"#c6d9d2"],[0.4,"#c2d8d0"],[0.6,"#69827d"],[0.82,"#c7c7a7"],[1.0,"#f9f9f8"]]},
 'imagination':       {dark:false,ink:"#272d2f",muted:"#677175",accent:"#386372",ramp:[[0.0,"#d8e2de"],[0.1,"#d8e2de"],[0.24,"#c8dbd3"],[0.4,"#c5d9d0"],[0.6,"#6d828a"],[0.82,"#e1dcd0"],[1.0,"#f9f9f8"]]},
 'oud-silk-mood':     {dark:false,ink:"#272b2f",muted:"#676d75",accent:"#385272",ramp:[[0.0,"#ebe9e5"],[0.1,"#ebe9e5"],[0.24,"#e3ded6"],[0.4,"#e2dcd2"],[0.6,"#9a8498"],[0.82,"#bcc4cd"],[1.0,"#f8f9f9"]]},
 'herod':             {dark:true,ink:"#efeeef",muted:"#aa9fa7",accent:"#cd9abe",ramp:[[0.0,"#11090e"],[0.293,"#3f2f3c"],[0.587,"#897055"],[1.0,"#d0ccc8"]]},
 'millesime-imperial': {dark:false,ink:"#272f2e",muted:"#677573",accent:"#35766d",ramp:[[0.0,"#d6e0dd"],[0.1,"#d6e0dd"],[0.24,"#c6d9d4"],[0.4,"#c2d8d2"],[0.6,"#5c8f88"],[0.82,"#d3ded4"],[1.0,"#f8f9f8"]]},
 'colonia-essenza':   {dark:false,ink:"#2d2f27",muted:"#717567",accent:"#677d2e",ramp:[[0.0,"#dde0d6"],[0.1,"#dde0d6"],[0.24,"#d4d9c6"],[0.4,"#d2d8c2"],[0.6,"#909d78"],[0.82,"#e0e0d2"],[1.0,"#f9f9f8"]]},
 'oud-for-greatness': {dark:true,ink:"#efefee",muted:"#aaa69f",accent:"#debe8a",ramp:[[0.0,"#0e0d0c"],[0.293,"#3b271f"],[0.587,"#8c6f40"],[1.0,"#d1cdc7"]]},
 'naxos':             {dark:true,ink:"#efeeef",muted:"#aa9fa7",accent:"#ca9dbc",ramp:[[0.0,"#10090e"],[0.293,"#392920"],[0.587,"#92763a"],[1.0,"#d1cec7"]]}
};
