import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-4";
import { works } from "../data/demstudio-gallery.js?v=20261228-world11";
initializeDisplayPreferences();
const jobs={
  "summit": {
    "doc": "summit",
    "base": 0,
    "page": {
      "size": [
        1280,
        1680
      ],
      "paper": "#101f32"
    },
    "ops": [
      {
        "batch": [
          {
            "id": "sky",
            "kind": "wash",
            "box": [
              0,
              0,
              1280,
              1680
            ],
            "grade": {
              "value": "y+.023*cloud+.014*grain",
              "ramp": [
                [
                  0,
                  "#c33423"
                ],
                [
                  0.17,
                  "#ec5830"
                ],
                [
                  0.43,
                  "#ffb164"
                ],
                [
                  0.65,
                  "#ffe8b5"
                ]
              ],
              "period": [
                0.35,
                0.11
              ]
            }
          },
          {
            "id": "disc",
            "kind": "dot",
            "at": [
              406,
              443
            ],
            "radius": 302,
            "fill": "#fff1c9"
          },
          {
            "id": "clouds",
            "kind": "wash",
            "box": [
              0,
              0,
              1280,
              1680
            ],
            "grade": {
              "seed": 91,
              "period": [
                0.44,
                0.022
              ],
              "value": "cloud",
              "ramp": [
                [
                  -2,
                  "#ff9d55"
                ],
                [
                  2,
                  "#ffe2a1"
                ]
              ],
              "alpha": "smooth(.65,1,cloud+.04*grain)*smooth(.08,.32,y)*.64"
            }
          },
          {
            "id": "mountain",
            "kind": "panorama",
            "source": "everest",
            "box": [
              0,
              0,
              1280,
              1680
            ],
            "lighting": "clay",
            "span": 11800,
            "yaw": 106,
            "pitch": 17,
            "lift": 1.65,
            "azimuth": 227,
            "altitude": 30,
            "aim": [
              0.52375,
              0.49680555555555556,
              0.49,
              0.302
            ],
            "grade": {
              "value": "luma*.72+.43*(depth-.46)-.89*smooth(.48,.88,y)+.01*grain+.017*cloud",
              "ramp": [
                [
                  -0.1,
                  "#101f32"
                ],
                [
                  0.19,
                  "#101f32"
                ],
                [
                  0.203,
                  "#1c374e"
                ],
                [
                  0.36,
                  "#1c374e"
                ],
                [
                  0.37,
                  "#3e606c"
                ],
                [
                  0.46,
                  "#3e606c"
                ],
                [
                  0.47,
                  "#c45235"
                ],
                [
                  0.53,
                  "#d06437"
                ],
                [
                  0.55,
                  "#ffa855"
                ],
                [
                  0.63,
                  "#ffac5c"
                ],
                [
                  0.64,
                  "#ffda8c"
                ],
                [
                  0.72,
                  "#ffebbc"
                ]
              ],
              "alpha": "1-smooth(.54,.635,depth)"
            }
          },
          {
            "id": "base",
            "kind": "rect",
            "box": [
              0,
              1150,
              1280,
              530
            ],
            "fill": {
              "from": [
                0,
                1150
              ],
              "to": [
                0,
                1370
              ],
              "colors": [
                "#101f3200",
                "#101f32"
              ]
            }
          },
          {
            "id": "title",
            "kind": "text",
            "at": [
              640,
              1494
            ],
            "text": "EVEREST",
            "face": "gill",
            "size": 185,
            "fill": "#ffe8b5",
            "track": 22,
            "align": "center",
            "bold": true
          },
          {
            "id": "legend",
            "kind": "text",
            "at": [
              640,
              1578
            ],
            "text": "HIMALAYA   /   8,849 M",
            "face": "gill",
            "size": 30,
            "fill": "#ff995b",
            "track": 10,
            "align": "center"
          },
          {
            "id": "paper",
            "kind": "wash",
            "box": [
              0,
              0,
              1280,
              1680
            ],
            "grade": {
              "seed": 321,
              "value": "grain+.5*cloud",
              "period": [
                0.021,
                0.04
              ],
              "ramp": [
                [
                  -2,
                  "#000000"
                ],
                [
                  2,
                  "#ffffff"
                ]
              ]
            },
            "blend": "overlay",
            "opacity": 0.155
          }
        ]
      }
    ]
  },
  "river": {
    "doc": "river",
    "base": 0,
    "page": {
      "size": [
        1200,
        1740
      ],
      "paper": "#0b1a22"
    },
    "ops": [
      {
        "batch": [
          {
            "id": "valley",
            "kind": "relief",
            "box": [
              0,
              0,
              1200,
              1740
            ],
            "crop": [
              0.205,
              0.401,
              0.405,
              0.58725
            ],
            "ramp": [
              [
                9,
                "#eaffdb"
              ],
              [
                14,
                "#93f3df"
              ],
              [
                19,
                "#20c6cc"
              ],
              [
                23,
                "#0796a6"
              ],
              [
                26,
                "#156972"
              ],
              [
                27.5,
                "#dbb46e"
              ],
              [
                28.8,
                "#98632a"
              ],
              [
                31,
                "#173b42"
              ],
              [
                42,
                "#072029"
              ],
              [
                65,
                "#06131e"
              ],
              [
                150,
                "#071827"
              ],
              [
                350,
                "#0c2934"
              ],
              [
                860,
                "#1c3842"
              ]
            ],
            "azimuth": 306,
            "strength": 0.29,
            "detail": 1.52
          },
          {
            "id": "low",
            "kind": "field",
            "box": [
              0,
              0,
              1200,
              1740
            ],
            "crop": [
              0.205,
              0.401,
              0.405,
              0.58725
            ],
            "value": "z",
            "alpha": "1-smooth(24,39,z)",
            "ramp": [
              [
                8,
                "#fff9c7"
              ],
              [
                14,
                "#55dec9"
              ],
              [
                19,
                "#0c6564"
              ],
              [
                28,
                "#031818"
              ]
            ],
            "blend": "screen",
            "opacity": 0.8
          },
          {
            "id": "dusk",
            "kind": "wash",
            "box": [
              0,
              0,
              1200,
              1740
            ],
            "grade": {
              "value": "y",
              "ramp": [
                [
                  0,
                  "#021322"
                ],
                [
                  1,
                  "#032428"
                ]
              ],
              "alpha": "smooth(.35,.79,x)*(1-smooth(.04,.37,y))*.91"
            }
          },
          {
            "id": "first",
            "kind": "text",
            "at": [
              985,
              240
            ],
            "text": "夜",
            "face": "song",
            "size": 141,
            "fill": "#f6e3b6",
            "track": 0,
            "align": "center"
          },
          {
            "id": "second",
            "kind": "text",
            "at": [
              985,
              403
            ],
            "text": "航",
            "face": "song",
            "size": 141,
            "fill": "#f6e3b6",
            "track": 0,
            "align": "center"
          },
          {
            "id": "caption",
            "kind": "text",
            "at": [
              865,
              254
            ],
            "text": "N O C T U R N E",
            "face": "gill",
            "size": 21,
            "fill": "#e5bf79",
            "track": 3,
            "align": "center",
            "angle": 90
          },
          {
            "id": "paper",
            "kind": "wash",
            "box": [
              0,
              0,
              1200,
              1740
            ],
            "grade": {
              "seed": 321,
              "value": "grain+.5*cloud",
              "period": [
                0.021,
                0.04
              ],
              "ramp": [
                [
                  -2,
                  "#000000"
                ],
                [
                  2,
                  "#ffffff"
                ]
              ]
            },
            "blend": "overlay",
            "opacity": 0.12
          }
        ]
      }
    ]
  },
  "island": {
    "doc": "island",
    "base": 0,
    "page": {
      "size": [
        1200,
        1520
      ],
      "paper": "#f5efdd"
    },
    "ops": [
      {
        "batch": [
          {
            "id": "sound",
            "kind": "etch",
            "source": "n40e013",
            "crop": [
              0.822,
              0.18,
              0.174,
              0.172
            ],
            "box": [
              0,
              0,
              1200,
              1520
            ],
            "region": {
              "above": 3,
              "seed": [
                0.56,
                0.49
              ]
            },
            "technique": "offset",
            "color": "#256c9e",
            "lines": 144,
            "width": ".123-.05*smooth(0,.15,distance)",
            "alpha": ".94*(1-smooth(.024,.136,distance))*smooth(.18,.284,y)"
          },
          {
            "id": "plate",
            "kind": "surface",
            "source": "n40e013",
            "crop": [
              0.822,
              0.18,
              0.174,
              0.172
            ],
            "box": [
              0,
              0,
              1200,
              1520
            ],
            "region": {
              "above": 3,
              "seed": [
                0.56,
                0.49
              ]
            },
            "transparent": true,
            "tint": "#d1d1d1",
            "shadeColor": "#030303",
            "azimuth": 313,
            "altitude": 35,
            "lift": 3.8,
            "grain": 0.006,
            "contrast": 1.6,
            "grade": {
              "value": "luma+.012*grain+.035*cloud",
              "ramp": [
                [
                  0,
                  "#0b2459"
                ],
                [
                  0.38,
                  "#0d327e"
                ],
                [
                  0.64,
                  "#1652ad"
                ],
                [
                  0.8,
                  "#2167be"
                ],
                [
                  0.86,
                  "#69a7d1"
                ],
                [
                  0.91,
                  "#d0e3df"
                ],
                [
                  0.945,
                  "#fff9de"
                ]
              ]
            }
          },
          {
            "id": "isolines",
            "kind": "etch",
            "box": [
              0,
              0,
              1200,
              1520
            ],
            "source": "n40e013",
            "crop": [
              0.822,
              0.18,
              0.174,
              0.172
            ],
            "color": "#fff7df",
            "technique": "iso",
            "lines": 500,
            "interval": 30,
            "width": 0.35,
            "alpha": "smooth(3,20,z)*.72"
          },
          {
            "id": "title",
            "kind": "text",
            "at": [
              600,
              195
            ],
            "text": "Ischia",
            "face": "book",
            "size": 170,
            "fill": "#123c78",
            "track": 1,
            "align": "center",
            "italic": true
          },
          {
            "id": "place",
            "kind": "text",
            "at": [
              600,
              258
            ],
            "text": "GOLFO DI NAPOLI",
            "face": "gill",
            "size": 23,
            "fill": "#123c78",
            "track": 8,
            "align": "center"
          },
          {
            "id": "foot",
            "kind": "text",
            "at": [
              600,
              1390
            ],
            "text": "40° 44′ N     ·     13° 54′ E",
            "face": "times",
            "size": 26,
            "fill": "#123c78",
            "track": 3,
            "align": "center",
            "italic": true
          },
          {
            "id": "paper",
            "kind": "wash",
            "box": [
              0,
              0,
              1200,
              1520
            ],
            "grade": {
              "seed": 321,
              "value": "grain+.5*cloud",
              "period": [
                0.021,
                0.04
              ],
              "ramp": [
                [
                  -2,
                  "#000000"
                ],
                [
                  2,
                  "#ffffff"
                ]
              ]
            },
            "blend": "overlay",
            "opacity": 0.2
          }
        ]
      }
    ]
  },
  "mist": {
    "doc": "mist",
    "base": 0,
    "page": {
      "size": [
        1800,
        1040
      ],
      "paper": "#f0ead7"
    },
    "ops": [
      {
        "batch": [
          {
            "id": "mist",
            "kind": "wash",
            "box": [
              0,
              0,
              1800,
              1040
            ],
            "grade": {
              "seed": 72,
              "period": [
                0.28,
                0.09
              ],
              "value": "y+cloud*.095",
              "ramp": [
                [
                  -0.2,
                  "#e1dbc6"
                ],
                [
                  0.37,
                  "#f8efdb"
                ],
                [
                  0.7,
                  "#dfdac8"
                ],
                [
                  1,
                  "#e1decb"
                ]
              ]
            }
          },
          {
            "id": "moon",
            "kind": "dot",
            "at": [
              588,
              382
            ],
            "radius": 96,
            "fill": "#ca5539"
          },
          {
            "id": "mountains",
            "kind": "panorama",
            "source": "n00e115",
            "box": [
              0,
              0,
              1800,
              1040
            ],
            "yaw": 345,
            "pitch": 13,
            "span": 88500,
            "lift": 19,
            "azimuth": 300,
            "baseline": 0.99,
            "base": 0,
            "value": "height*.46+shade*.54",
            "ramp": [
              [
                0,
                "#080e12"
              ],
              [
                1,
                "#f5f4e8"
              ]
            ],
            "light": 0,
            "density": 1,
            "mist": "#f0ead7",
            "grade": {
              "seed": 85,
              "period": [
                0.24,
                0.063
              ],
              "value": "depth*.93+luma*.29+.06*cloud+.014*grain-.23*y+.095",
              "ramp": [
                [
                  0.04,
                  "#0e2224"
                ],
                [
                  0.22,
                  "#1d3a38"
                ],
                [
                  0.42,
                  "#46645a"
                ],
                [
                  0.58,
                  "#84978a"
                ],
                [
                  0.76,
                  "#bfc6b1"
                ],
                [
                  0.94,
                  "#e0ddc9"
                ],
                [
                  1.05,
                  "#f2ecd9"
                ]
              ],
              "alpha": "1-smooth(.82,1,depth)"
            }
          },
          {
            "id": "veil",
            "kind": "wash",
            "box": [
              0,
              0,
              1800,
              1040
            ],
            "grade": {
              "seed": 231,
              "period": [
                0.29,
                0.063
              ],
              "value": "cloud",
              "ramp": [
                [
                  -2,
                  "#d4d8c8"
                ],
                [
                  1,
                  "#f4efdd"
                ]
              ],
              "alpha": "smooth(.05,1.23,cloud+.035*grain)*smooth(.08,.34,y)*(1-smooth(.69,.96,y))*.79"
            }
          },
          {
            "id": "near",
            "kind": "panorama",
            "source": "n00e115",
            "box": [
              0,
              -165,
              1800,
              1205
            ],
            "yaw": 185,
            "pitch": 12,
            "span": 88500,
            "lift": 14,
            "azimuth": 300,
            "baseline": 0.95,
            "base": 0,
            "value": "height*.46+shade*.54",
            "ramp": [
              [
                0,
                "#080e12"
              ],
              [
                1,
                "#f5f4e8"
              ]
            ],
            "light": 0,
            "density": 1,
            "mist": "#f0ead7",
            "grade": {
              "value": "luma*.67+depth*.7+cloud*.068+.04*grain",
              "ramp": [
                [
                  0.03,
                  "#0b1d21"
                ],
                [
                  0.4,
                  "#0e292a"
                ],
                [
                  0.61,
                  "#2e4c45"
                ],
                [
                  0.74,
                  "#49645a"
                ],
                [
                  1,
                  "#a8b19e"
                ]
              ],
              "alpha": "1-smooth(.35,.62,depth)"
            }
          },
          {
            "id": "top",
            "kind": "text",
            "at": [
              1545,
              212
            ],
            "text": "烟",
            "face": "script",
            "size": 149,
            "fill": "#152b2a",
            "track": 0,
            "align": "center"
          },
          {
            "id": "lower",
            "kind": "text",
            "at": [
              1545,
              352
            ],
            "text": "岚",
            "face": "script",
            "size": 149,
            "fill": "#152b2a",
            "track": 0,
            "align": "center"
          },
          {
            "id": "seal",
            "kind": "rect",
            "box": [
              1523,
              395,
              44,
              45
            ],
            "fill": "#b4412c"
          },
          {
            "id": "sign",
            "kind": "text",
            "at": [
              1545,
              430
            ],
            "text": "山",
            "face": "li",
            "size": 36,
            "fill": "#f0ead7",
            "track": 0,
            "align": "center"
          },
          {
            "id": "paper",
            "kind": "wash",
            "box": [
              0,
              0,
              1800,
              1040
            ],
            "grade": {
              "seed": 321,
              "value": "grain+.5*cloud",
              "period": [
                0.021,
                0.04
              ],
              "ramp": [
                [
                  -2,
                  "#000000"
                ],
                [
                  2,
                  "#ffffff"
                ]
              ]
            },
            "blend": "overlay",
            "opacity": 0.14
          }
        ]
      }
    ]
  }
};
let mode='style';
const $=q=>document.querySelector(q),language=()=>document.documentElement.lang==='en'?'en':'zh',root=new URL('./',location.href),dialog=$('#lightbox'),photo=dialog.querySelector('img');
let current=0;
const name=w=>language()==='en'?w.titleEn:w.title;
function promptFor(w){
 const zh=language()==='zh',sz=w.width+' × '+w.height;
 if(mode==='exact'){
 if(w.dem){
  if(!jobs[w.id])return '';
  const edge=Math.max(w.width,w.height);
  const text=zh?
   '在 DEMStudio 0.4.0 制图原型 MCP 新会话中，确认支持 source-rgb。使用 Copernicus GLO-30 原始瓦片 '+w.dem+'，把下方 JSON 的 source 文件名替换为该瓦片的本机绝对路径，保留原始裁区。缺少原始数据时先报告缺项。调用 figure_edit，再以 doc='+w.id+'、返回的 rev 和 edge='+edge+' 调用 figure_export，使用 figure_save 将 PNG 另存为新文件。核对尺寸 '+sz+'。':
   'Start a fresh DEMStudio 0.4.0 figure MCP session with source-rgb support. Use the original Copernicus GLO-30 tile '+w.dem+'. Replace the source filename in the JSON with the absolute local path to this tile. Keep the crop. Report missing data before proceeding. Send the JSON to figure_edit. Call figure_export with doc='+w.id+', the returned rev and edge='+edge+'. Use figure_save to write a new PNG. Check its dimensions: '+sz+'.';
  const extra=w.aux?(zh?'另需配准栅格 '+w.aux+'，同时替换其本机路径。制备方法见 prints/credits.txt。':'Also supply the aligned raster '+w.aux+' and replace its local path. See prints/credits.txt for preparation.'):'';
  return text+(extra?'\n'+extra:'')+'\n\n'+JSON.stringify(jobs[w.id],null,2);
 }
 const part=zh?'在新的 DEMStudio 制图原型 MCP 会话中，用 figure_context 核对已登记数据源和字体。将下方 JSON 原样作为 figure_edit 参数。再调用 figure_export，doc 取 '+w.id+'，rev 取编辑回执，edge 为 3000，delivery 为 full。检查 issues 为空，保存返回的 PNG，尺寸应为 '+sz+'。若缺少原始资源，先报告缺项，不替换数据。':'Start a fresh DEMStudio figure prototype MCP session. Check registered sources and fonts with figure_context. Send the JSON below unchanged to figure_edit. Call figure_export with doc '+w.id+', returned rev, edge 3000 and delivery full. Check for empty issues and save the returned PNG at '+sz+'. Report missing assets instead of substituting them.';
 return part+'\n\n'+JSON.stringify(jobs[w.id],null,2);
 }
 if(mode==='desktop')return zh?['通过 DEMStudio 0.3.0 MCP，在我当前打开的 DEM 上模拟《'+w.title+'》的构图与色调。先确认目标实例，保存场景快照，读取可用参数，保留当前表面模式。',w.cn,'只渲染地形，省略原版画的题字、图形装饰和多层合成。先用 capture_preview 取样，按地形调整光照与色带，确认没有裁切主体。按当前视图另存 '+sz+' PNG，若未指定目录先问我。检查导出结果并恢复快照。'].join('\n\n'):['Use DEMStudio 0.3.0 MCP on my open DEM to approximate the composition and colors of '+w.titleEn+'. Confirm the target instance, save a snapshot, inspect available settings and preserve surface mode.',w.en,'Render the terrain only. Omit lettering, graphic overlays and compositing. Inspect capture_preview and adjust for the current terrain. Export the current view as a new '+sz+' PNG. Ask for the folder if unspecified, verify export and restore the snapshot.'].join('\n\n');
 return zh?['用 DEMStudio 制图原型 MCP，以我的高程数据创作一幅《'+w.title+'》风格的地形版画。用 figure_context 核对数据源，用 terrain_query 确认范围和高程分布。',w.cn,w.extra,'按我的地形重新确定取景范围与色阶，保留画幅比例。用 figure_edit 在新画布上分层绘制；先看小样，检查主体边缘和色彩，再用 figure_export 输出 '+sz+' PNG。不要沿用原作地名。'].join('\n\n'):['Use the DEMStudio figure prototype MCP to make a terrain print in the style of '+w.titleEn+' with my elevation data. Check the source with figure_context and inspect extent and heights with terrain_query.',w.en,w.extraEn,'Adapt the framing and stops to my terrain. Use figure_edit on a new sheet, review a proof and use figure_export to output a '+sz+' PNG. Do not reuse the original place names.'].join('\n\n')
}
const wall=$('.wall'),stage=$('.stage'),canvas=$('.canvas'),promptBox=$('.prompt'),back=$('.return'),copy=$('.copy'),digits=i=>String(i).padStart(2,'0');
let scrollOrigin=0,origin=0,copyTimer,transition;
const pending=new Map();
function readRecipe(w){
 if(pending.has(w.id))return;
 const url=new URL('prints/'+w.id+'.json',root);
 const request=fetch(url).then(response=>{
  if(!response.ok)throw Error('Missing recipe');
  return response.json();
 }).then(job=>{
  if(job.doc!==w.id||!Array.isArray(job.ops))throw Error('Invalid recipe');
  jobs[w.id]=job;
  if(works[current]===w&&mode==='exact')render();
 }).catch(()=>{
  if(works[current]===w&&mode==='exact'){
   const retry=document.createElement('button');
   retry.textContent=language()==='zh'?'重试':'Retry';
   retry.onclick=()=>render();
   promptBox.replaceChildren(retry);
  }
 }).finally(()=>pending.delete(w.id));
 pending.set(w.id,request);
}
// Keep the DOM and keyboard order identical to the print catalog.
const tiles=works.map((work,index)=>{
 const tile=document.createElement('button');
 const image=new Image(work.width,work.height);
 tile.type='button';
 tile.className='tile';
 if(index>=10)image.loading='lazy';
 image.src=new URL(work.preview,root);
 image.style.viewTransitionName='art-'+index;
 tile.append(image);
 tile.onclick=()=>openWork(index);
 return tile;
});
wall.append(...tiles);

const H=(...items)=>({axis:'x',items});
const V=(...items)=>({axis:'y',items});
const first=H(1,V(H(2,3),4));
const desktop=[
 H(first,V(H(5,6),H(7,8)),9),
 H(V(H(10,11),12),V(H(13,14),H(15,16)),17),
 H(18,V(19,H(20,21)),22,V(H(23,24),25)),
 H(26,V(H(27,28),H(29,30)),31)
];
const small=[
 first,H(5,6,7),H(V(8,9),10),H(11,12,13),
 H(14,V(15,16)),H(17,18),H(V(19,20),21),
 H(22,23,24),H(25,V(26,H(27,28))),H(29,30,31)
];
const tablet=[first,H(5,6,7,8),H(9,V(10,11),12),H(13,14,15,16),H(17,18,V(19,H(20,21))),H(22,23,24),H(V(25,26),27,28),H(29,30,31)];

// For a group of untrimmed images, width = ratio * height + offset.
// Adding a horizontal gutter increases width; a vertical one reduces the usable height.
function measure(tree,gap){
 if(typeof tree==='number'){
  const work=works[tree-1];
  return {ratio:work.width/work.height,offset:0,tile:tiles[tree-1]};
 }
 const children=tree.items.map(item=>measure(item,gap));
 const gutters=gap*(children.length-1);
 if(tree.axis==='x'){
  const ratio=children.reduce((total,c)=>total+c.ratio,0);
  const offset=children.reduce((total,c)=>total+c.offset,gutters);
  return {axis:tree.axis,children,ratio,offset};
 }
 const ratio=1/children.reduce((total,c)=>total+1/c.ratio,0);
 const offset=ratio*children.reduce((total,c)=>total+c.offset/c.ratio,-gutters);
 return {axis:tree.axis,children,ratio,offset};
}

function place(node,x,y,width,height,gap){
 if(node.tile){
  Object.assign(node.tile.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
  return;
 }
 const across=node.axis==='x';
 for(const child of node.children){
  const w=across?child.ratio*height+child.offset:width;
  const h=across?height:(width-child.offset)/child.ratio;
  place(child,x,y,w,h,gap);
  if(across)x+=w+gap;
  else y+=h+gap;
 }
}

function arrangeWall(){
 if(wall.hidden)return;
 const width=wall.getBoundingClientRect().width;
 if(!width)return;
 const gap=parseFloat(getComputedStyle(wall).columnGap);
 const groups=width<550?small:width<900?tablet:desktop;
 let top=0;
 function add(group,limit=width){
  const node=measure(group,gap);
  const h=(limit-node.offset)/node.ratio;
  place(node,(width-limit)/2,top,limit,h,gap);
  top+=h+gap;
 }
 const curated=42;
 if(tiles.length>=curated){
  groups.forEach(group=>add(group));
  const straits=H(V(32,34),33);
  const rivers=H(35,36,37);
  const fogo=H(38,39,40);
  const maui=H(41,42);
  if(width>=900){add(H(straits,rivers));add(H(fogo,maui))}
  else {add(straits);add(rivers);add(fogo);add(maui)}
 }
 // Balance any later additions over as few rows as possible without a lone oversized last image.
 const start=tiles.length>=curated?curated:0;
 const capacity=width<550?3:width<900?4:6;
 for(let i=start;i<tiles.length;){
  const remaining=tiles.length-i;
  const count=Math.ceil(remaining/Math.ceil(remaining/capacity));
  const row=H(...Array.from({length:count},(_,n)=>i+n+1));
  add(row,Math.min(width,(width+gap)*count/capacity-gap));
  i+=count;
 }
 wall.style.height=Math.max(0,top-gap)+'px';
}
new ResizeObserver(arrangeWall).observe(wall);
arrangeWall();
function resetCopy(){clearTimeout(copyTimer);copy.querySelector('span').textContent=language()==='zh'?(mode==='exact'?'复制完整指令':'复制提示词'):(mode==='exact'?'Copy full command':'Copy prompt')}
function render(){
 const w=works[current],zh=language()==='zh',url=new URL(w.image,root).href;
 tiles.forEach((tile,i)=>{tile.ariaLabel=(zh?'查看':'View ')+name(works[i]);const img=tile.querySelector('img');if(img)img.alt=name(works[i])});
 $('.workname').textContent=name(w);$('.style').textContent=zh?w.style:w.styleEn;
 $('.original').href=url;
 $('.param').href='prints/'+w.id+'.json';
 $('.meta').textContent=w.width+' × '+w.height+'　·　'+w.source;
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 $('.engine').textContent=mode==='desktop'?(zh?'0.3.0 MCP · 近似效果':'0.3.0 MCP · Approximation'):(zh?'制图原型 MCP':'Figure prototype MCP');
 const loading=mode==='exact'&&w.dem&&!jobs[w.id];
 copy.disabled=!!loading;
 promptBox.textContent=loading?'…':promptFor(w);promptBox.scrollTop=0;resetCopy();
 if(loading)readRecipe(w);
 $('.number').textContent=digits(current+1)+'　/　'+digits(works.length);
 const big=canvas.querySelector('img');if(big)big.alt=name(w);
 if(dialog.open){photo.src=url;photo.alt=name(w);$('.viewer-info strong').textContent=name(w);$('.viewer-info a').href=url;$('.count').textContent=$('.number').textContent;$('.by').textContent=zh?w.author:w.authorEn}
}
function moveImage(i){
 if(canvas.firstChild)tiles[current].append(canvas.firstChild);
 current=i;const img=tiles[i].firstChild;img.loading='eager';canvas.append(img);render()
}
function animate(fn,closing=false){
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){fn();return}
 transition?.skipTransition();
 document.documentElement.classList.toggle('leaving',closing);
 transition=document.startViewTransition(fn)
}
function writeHash(i,replace){
 const u=new URL(location.href);u.hash=works[i].id;
 history[replace?'replaceState':'pushState']({flow:replace?!!history.state?.flow:true},'',u)
}
function openWork(i,fromHistory=false){
 origin=i;scrollOrigin=scrollY;
 document.documentElement.style.setProperty('--push',i%2?'-12vw':'12vw');if(!fromHistory)writeHash(i,false);
 animate(()=>{
  wall.hidden=true;$('.mast').hidden=true;stage.hidden=false;document.body.classList.add('viewing');
  moveImage(i);window.scrollTo({top:0,behavior:'instant'});back.focus({preventScroll:true});
 })
}
function exit(fromHistory=false){
 if(stage.hidden)return;
 if(!fromHistory&&history.state?.flow){history.back();return}
 if(!fromHistory)history.replaceState(null,'',location.pathname+location.search);
 if(dialog.open)dialog.close();
 animate(()=>{
  tiles[current].append(canvas.firstChild);stage.hidden=true;document.body.classList.remove('viewing');$('.mast').hidden=false;wall.hidden=false;arrangeWall();
  window.scrollTo({top:scrollOrigin,behavior:'instant'});tiles[origin].focus({preventScroll:true});setTimeout(()=>{if(stage.hidden)scrollTo({top:scrollOrigin,behavior:'instant'})},70)
 },true)
}
function cycle(delta){
 const i=(current+delta+works.length)%works.length;
 moveImage(i);writeHash(i,true);
 if(!dialog.open)window.scrollTo({top:0,behavior:'instant'});
}
back.onclick=()=>exit();
document.querySelectorAll('.prev,.next').forEach(b=>b.onclick=()=>cycle(b.matches('.next')?1:-1));
$('.exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog||e.target.classList.contains('viewer-frame'))dialog.close()};
canvas.tabIndex=0;canvas.setAttribute('role','button');
function localize(){canvas.ariaLabel=language()==='zh'?'放大作品':'Enlarge artwork';render()}
canvas.onclick=()=>{dialog.showModal();render()};
canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();canvas.click()}};
document.addEventListener('keydown',e=>{
 if(stage.hidden||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'&&!dialog.open){e.preventDefault();exit()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1)}
});
copy.onclick=async()=>{
 const text=promptBox.textContent,zh=language()==='zh';let ok=false;
 try{await navigator.clipboard.writeText(text);ok=true}catch{
  const tmp=document.createElement('textarea');tmp.style.cssText='position:fixed;left:0;top:0;opacity:0';tmp.value=text;document.body.append(tmp);tmp.select();
  try{ok=document.execCommand('copy')}catch{}tmp.remove();copy.focus({preventScroll:true})
 }
 if(promptBox.textContent!==text)return;
 if(!ok){const r=document.createRange();r.selectNodeContents(promptBox);getSelection().removeAllRanges();getSelection().addRange(r)}
 copy.querySelector('span').textContent=ok?(zh?'已复制':'Copied'):(zh?'已选中，请手动复制':'Selected for manual copy');
 clearTimeout(copyTimer);copyTimer=setTimeout(resetCopy,2000)
};
for(const el of [canvas,photo]){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4){if(e.cancelable)e.preventDefault();cycle(dx<0?1:-1)}start=null},{passive:false})
}
history.scrollRestoration='manual';
function route(){
 const i=works.findIndex(w=>'#'+w.id===location.hash);
 if(i===-1)exit(true);else if(stage.hidden)openWork(i,true);else moveImage(i)
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render()});
window.addEventListener('popstate',route);document.addEventListener('dvspatial:languagechange',localize);localize();route();
