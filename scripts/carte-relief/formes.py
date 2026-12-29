import json,re,sys,cv2,numpy as np
D=sys.argv[1]; R=json.load(open(D+'/regions.json',encoding='utf8')); K=14
for r in R:
    m=np.zeros((600*K,740*K),np.uint8); outre=bool(r.get('cadre'))
    for p in re.findall(r'M([^MZ]+)Z?',r['d']):
        q=np.array([list(map(float,c.split(','))) for c in re.split(r'[L ]+',p.strip()) if c]); cv2.fillPoly(m,[np.round(q*K).astype(np.int32)],255)
    m=cv2.GaussianBlur(m,(0,0),K*1.15); m=((m>140)*255).astype(np.uint8)
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); r['poly']=[]
    for c in cs:
        if cv2.contourArea(c)<K*K*(7 if outre else 10): continue
        z=c[:,0].astype(float); n=len(z); w=np.exp(-np.linspace(-2,2,15)**2); w/=w.sum(); z=np.stack([np.convolve(np.r_[z[-7:,i],z[:,i],z[:7,i]],w,'valid') for i in (0,1)],1); r['poly'].append((z[::6]/K).round(3).tolist())
    x=cv2.distanceTransform(m,cv2.DIST_L2,5); _,_,_,l=cv2.minMaxLoc(x); M=cv2.moments(m); r['centre']=[M['m10']/M['m00']/K,M['m01']/M['m00']/K]
json.dump(R,open(D+'/formes.json','w'))
print([(r['nom'],len(r['poly'])) for r in R])