// Eight-connected foreground components, then merge nearby bounding rectangles.
export function detectObjects(data,w,h,alpha,minArea,merge){
 const n=w*h, mask=new Uint8Array(n), queue=new Int32Array(n), boxes=[];
 for(let i=0;i<n;i++)mask[i]=data[i*4+3]>alpha?1:0;
 for(let i=0;i<n;i++){
  if(!mask[i])continue;let head=0,tail=1,minX=i%w,maxX=minX,minY=Math.floor(i/w),maxY=minY;mask[i]=0;queue[0]=i;
  while(head<tail){const p=queue[head++],x=p%w,y=Math.floor(p/w);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
   for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){const j=yy*w+xx;if(mask[j]){mask[j]=0;queue[tail++]=j;}}
  }
  boxes.push({x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1,area:tail});
 }
 // Filter isolated specks before expensive grouping; keep nearby small parts above minimum.
 let result=boxes.filter(b=>b.area>=minArea);
 if(result.length>3000)throw new Error('独立物体过多，请提高最小像素面积或透明阈值。');
 let changed=true;
 while(changed){changed=false;result.sort((a,b)=>a.x-b.x);outer:for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length;j++){
  const a=result[i],b=result[j];if(b.x>a.x+a.w+merge)break;
  const dx=Math.max(0,b.x-a.x-a.w,a.x-b.x-b.w),dy=Math.max(0,b.y-a.y-a.h,a.y-b.y-b.h);
  if(Math.hypot(dx,dy)<=merge){result[i]=union(a,b);result.splice(j,1);changed=true;break outer;}
 }}
 // Group sprites into approximate rows and sort left to right.
 result.sort((a,b)=>a.y-b.y||a.x-b.x);const rows=[];
 for(const b of result){let row=rows.find(r=>b.y<r.bottom&&b.y+b.h>r.top);if(!row){row={top:b.y,bottom:b.y+b.h,boxes:[]};rows.push(row);}row.boxes.push(b);row.top=Math.min(row.top,b.y);row.bottom=Math.max(row.bottom,b.y+b.h);}
 return rows.flatMap(r=>r.boxes.sort((a,b)=>a.x-b.x));
}
export function union(a,b){const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);return {x,y,w:Math.max(a.x+a.w,b.x+b.w)-x,h:Math.max(a.y+a.h,b.y+b.h)-y,area:(a.area||0)+(b.area||0)};}
