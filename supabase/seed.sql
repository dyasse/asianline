insert into public.categories(slug,name,description,sort_order) values
('skincare','{"en":"Skincare","fr":"Soins du visage","ar":"العناية بالبشرة"}','{"en":"Cleansers, serums and moisturisers for considered daily routines."}',1),
('makeup','{"en":"Makeup","fr":"Maquillage","ar":"مكياج"}','{"en":"Refined colour and complexion essentials."}',2),
('haircare','{"en":"Haircare","fr":"Soins capillaires","ar":"العناية بالشعر"}','{"en":"Cleansing, conditioning and styling rituals."}',3),
('fragrance','{"en":"Fragrance","fr":"Parfums","ar":"عطور"}','{"en":"Signature scents and elegant discoveries."}',4),
('beauty-tools','{"en":"Beauty Tools","fr":"Accessoires beauté","ar":"أدوات التجميل"}','{"en":"Thoughtful tools for everyday rituals."}',5),
('body-care','{"en":"Body Care","fr":"Soins du corps","ar":"العناية بالجسم"}','{"en":"Comforting care from neck to toe."}',6),
('mens-care','{"en":"Men''s Care","fr":"Soins homme","ar":"العناية بالرجال"}','{"en":"Simple, effective daily grooming."}',7),
('gift-sets','{"en":"Gift Sets","fr":"Coffrets cadeaux","ar":"مجموعات الهدايا"}','{"en":"Curated beauty gifts for every occasion."}',8)
on conflict(slug) do nothing;

insert into public.brands(slug,name,description,country,featured) values
('elan-botanics','Élan Botanics','Modern botanical skincare with elegant textures.','MA',true),
('maison-rosa','Maison Rosa','Refined colour cosmetics inspired by soft Moroccan light.','MA',true),
('noura-rituals','Noura Rituals','Nourishing hair and body rituals.','MA',true),
('atelier-no-8','Atelier No. 8','Contemporary fragrance compositions.','FR',true),
('onda-studio','Onda Studio','Functional, beautifully made beauty tools.','PT',false),
('lune-laboratoire','Lune Laboratoire','Precise skin formulas for everyday use.','FR',true),
('sahara-bloom','Sahara Bloom','Warm botanical body care.','MA',false),
('arc-beauty','Arc Beauty','Modern essentials for polished, effortless makeup.','IT',false)
on conflict(slug) do nothing;

with source(name,slug,category_slug,brand_slug,price,compare_at,featured,best_seller,new_arrival) as (values
('Lumière Vitamin C Serum','lumiere-vitamin-c-serum','skincare','elan-botanics',329,399,true,true,false),
('Cloud Cream Cleanser','cloud-cream-cleanser','skincare','elan-botanics',219,null,true,false,true),
('Barrier Comfort Cream','barrier-comfort-cream','skincare','lune-laboratoire',349,null,false,true,false),
('Midnight Renewal Essence','midnight-renewal-essence','skincare','lune-laboratoire',389,449,true,false,true),
('Rosewater Hydration Mist','rosewater-hydration-mist','skincare','sahara-bloom',169,null,false,false,false),
('Mineral Daily Veil SPF 50','mineral-daily-veil-spf-50','skincare','elan-botanics',299,null,true,true,false),
('Velvet Rose Lip Color','velvet-rose-lip-color','makeup','maison-rosa',189,229,true,true,false),
('Soft Focus Blush','soft-focus-blush','makeup','maison-rosa',199,null,true,false,true),
('Silk Skin Tint','silk-skin-tint','makeup','arc-beauty',289,null,false,true,false),
('Precision Brow Veil','precision-brow-veil','makeup','arc-beauty',159,null,false,false,true),
('Moonlight Highlighter','moonlight-highlighter','makeup','maison-rosa',219,249,false,false,false),
('Length & Lift Mascara','length-and-lift-mascara','makeup','arc-beauty',179,null,true,true,false),
('Nourishing Hair Elixir','nourishing-hair-elixir','haircare','noura-rituals',279,null,true,true,true),
('Silk Repair Hair Mask','silk-repair-hair-mask','haircare','noura-rituals',259,299,false,true,false),
('Gentle Scalp Cleanser','gentle-scalp-cleanser','haircare','noura-rituals',229,null,false,false,false),
('Gloss Finish Leave-In','gloss-finish-leave-in','haircare','noura-rituals',199,null,true,false,true),
('Fleur d’Ambre Eau de Parfum','fleur-dambre-eau-de-parfum','fragrance','atelier-no-8',649,720,true,true,false),
('Cedar Neroli Eau de Parfum','cedar-neroli-eau-de-parfum','fragrance','atelier-no-8',679,null,true,false,true),
('Soft Musk Travel Spray','soft-musk-travel-spray','fragrance','atelier-no-8',249,null,false,true,false),
('Jade Facial Ritual Set','jade-facial-ritual-set','beauty-tools','onda-studio',239,null,true,false,false),
('Precision Makeup Brush Edit','precision-makeup-brush-edit','beauty-tools','onda-studio',319,369,false,true,false),
('Cooling Eye Globes','cooling-eye-globes','beauty-tools','onda-studio',189,null,false,false,true),
('Amber Body Soufflé','amber-body-souffle','body-care','sahara-bloom',229,null,true,true,false),
('Neroli Hand Balm','neroli-hand-balm','body-care','sahara-bloom',129,null,false,false,true),
('Smoothing Body Polish','smoothing-body-polish','body-care','sahara-bloom',199,null,false,false,false),
('Daily Face & Beard Wash','daily-face-beard-wash','mens-care','elan-botanics',189,null,false,true,false),
('Cedar Grooming Oil','cedar-grooming-oil','mens-care','noura-rituals',219,null,false,false,true),
('Radiance Discovery Set','radiance-discovery-set','gift-sets','elan-botanics',499,579,true,true,false),
('Maison Rosa Lip Wardrobe','maison-rosa-lip-wardrobe','gift-sets','maison-rosa',439,499,true,false,true),
('Evening Ritual Gift Box','evening-ritual-gift-box','gift-sets','noura-rituals',589,659,true,true,false)
)
insert into public.products(category_id,brand_id,slug,sku,name,short_description,description,price,compare_at_price,featured,best_seller,new_arrival,search_keywords)
select c.id,b.id,s.slug,'AS-'||lpad(row_number() over()::text,4,'0'),jsonb_build_object('en',s.name,'fr',s.name,'ar',s.name),jsonb_build_object('en','A carefully selected Asianline beauty essential.'),jsonb_build_object('en','A premium formula with clear product information, considered use guidance and an elegant sensorial experience.'),s.price,s.compare_at,s.featured,s.best_seller,s.new_arrival,array[s.category_slug,s.brand_slug]
from source s join public.categories c on c.slug=s.category_slug join public.brands b on b.slug=s.brand_slug
on conflict(slug) do nothing;

insert into public.product_variants(product_id,sku,title,attributes,price)
select id,sku||'-STD','{"en":"Standard"}',jsonb_build_object('size','standard'),price from public.products
on conflict(sku) do nothing;
insert into public.inventory(variant_id,quantity,reserved,low_stock_threshold)
select id,12+(row_number() over()%25)::integer,0,5 from public.product_variants
on conflict(variant_id) do nothing;

insert into public.coupons(code,description,discount_type,discount_value,minimum_order,maximum_discount,usage_limit,per_user_limit) values
('BEAUTY10','10% off a first Asianline order','percentage',10,250,150,500,1),
('FREESHIP','Complimentary standard delivery','free_shipping',0,600,null,null,3)
on conflict(code) do nothing;
