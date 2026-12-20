import sys
from PIL import Image
pre,out,*n=sys.argv[1:];im=[Image.open(f'/tmp/hg/{pre}{k}.jpg') for k in n];W,H=im[0].size;r=(len(im)+1)//2;o=Image.new('RGB',(W*2,H*r))
for i,x in enumerate(im):o.paste(x,((i%2)*W,(i//2)*H))
o.save(out)
