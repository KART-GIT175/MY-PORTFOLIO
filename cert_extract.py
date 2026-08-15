import os
import pymupdf
from PIL import Image

base = r'C:\Users\saxen\Downloads'
files = [
    ('data analytics certifications.pdf', os.path.join(base, 'data analytics certifications.pdf'), 'forage'),
    ('Azure Fundamentals.pdf', os.path.join(base, 'Azure Fundamentals.pdf'), 'azure'),
]

out_dir = os.path.join(os.getcwd(), 'src', 'assets', 'certs')
os.makedirs(out_dir, exist_ok=True)

for name, path, label in files:
    doc = pymupdf.open(path)
    print('\nFILE:', name)
    for i in range(doc.page_count):
        page = doc[i]
        text = page.get_text('text')
        print(f'--- PAGE {i+1} ---')
        print(text[:2000])
        pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
        img = Image.frombytes('RGB', [pix.width, pix.height], pix.samples)
        # keep the central certificate body area with a little margin
        crop = img.crop((0, 0, pix.width, pix.height))
        crop_path = os.path.join(out_dir, f'{label}-{i+1}.png')
        crop.save(crop_path)
        print('saved:', crop_path)
