import { POI, Route } from './types';

// Points of Interest Data
export const POIS: Record<string, POI> = {
  "poi_donglired_xinhaijinianguan001": {
    "id": "poi_donglired_xinhaijinianguan001", "name": "永春辛亥革命纪念馆", "local_name": "辛亥纪念馆", "type": "red",
    "desc": "为了弘扬郑玉指大忠大孝的精神，东里村设立郑玉指展厅，纪念其爱国事迹。永春为闽南著名侨乡，30多位华侨追随孙中山参加革命，纪念馆依托郑氏宗祠修建，展示永春人与辛亥革命渊源。",
    "location": "东里村", "images": [], "video": "", "recognizable": ["青石板台阶", "老式木桌", "革命标语拓片", "煤油灯"],
    "duration": "20分钟", "open_time": "全年", "tips": "院内禁止吸烟", "related_knowledge": ["history"], "related_pois": [], "coords": [118.9655, 25.8855]
  },
  "poi_donglired_jingyizhuang001": {
    "id": "poi_donglired_jingyizhuang001", "name": "旌义状石碑（侨光亭内）", "local_name": "旌义状", "type": "red",
    "desc": "1912年孙中山亲颁'旌义状'予郑玉指，表彰其革命贡献。碑文勒石，全国罕见，立于侨光亭内，见证东里华侨爱国情怀。",
    "location": "东里村", "images": [], "video": "", "recognizable": ["侨光亭", "旌义状石碑"],
    "duration": "20分钟", "open_time": "全年", "tips": "院内禁止吸烟", "related_knowledge": ["history"], "related_pois": [], "coords": [118.9660, 25.8850]
  },
  "poi_red_guntou": {
    "id": "poi_red_guntou", "name": "古炮楼（瞭望塔）", "local_name": "古炮楼", "type": "red",
    "desc": "始建于明代，清末重建，抗日战争时期作为瞭望哨使用，位于布兜山顶，可俯瞰全村，具有抗倭、抗匪、抗战的历史意义。",
    "location": "布兜山顶", "images": [], "video": "", "recognizable": ["古炮楼墙体", "瞭望孔"], "duration": "40分钟", "open_time": "全年", "tips": "山路较陡，注意安全", "related_knowledge": ["history", "military"], "related_pois": ["poi_donglired_xinhaijinianguan001"], "coords": [118.9620, 25.8820]
  },
  "poi_red_jiqing": {
    "id": "poi_red_jiqing", "name": "集庆廊桥", "local_name": "集庆廊桥", "type": "red",
    "desc": "清末始建，1956年旅菲侨亲重修，2016年旅星侨亲郑少华捐资重建，是侨胞参与家乡建设的历史见证，展现传统闽南建筑工艺。",
    "location": "东里村水口", "images": [], "video": "", "recognizable": ["木结构廊桥", "石墩基础"], "duration": "30分钟", "open_time": "全年", "tips": "不可在桥上堆放杂物", "related_knowledge": ["architecture", "overseas_chinese"], "related_pois": ["poi_donglired_jingyizhuang001"], "coords": [118.9700, 25.8880]
  },
   "poi_red_yangwei": {
    "id": "poi_red_yangwei", "name": "洋杆尾古民居群", "local_name": "洋杆尾古民居", "type": "red",
    "desc": "包含革命烈士郑拔桶故居，闽南传统民居建筑，展现侨乡文化特色，记录华侨抗日、支援革命的历史。",
    "location": "洋杆尾", "images": [], "video": "", "recognizable": ["闽南古建筑", "砖石结构"], "duration": "1小时", "open_time": "全年", "tips": "保护古建筑，禁止破坏", "related_knowledge": ["architecture", "revolutionary_history"], "related_pois": ["poi_donglired_xinhaijinianguan001"], "coords": [118.9715, 25.8835]
  },
  "poi_red_wanzhu": {
    "id": "poi_red_wanzhu", "name": "昭灵宫", "local_name": "昭灵宫", "type": "red",
    "desc": "武安尊王圣诞巡境重要场所，传统闽南建筑工艺，民间信仰文化，每年农历六月十七举行盛大巡境活动。",
    "location": "东里村中心", "images": [], "video": "", "recognizable": ["庙宇建筑", "祭祀器物"], "duration": "30分钟", "open_time": "全年", "tips": "参与祭祀活动请保持肃静", "related_knowledge": ["folk_religion", "architecture"], "related_pois": [], "coords": [118.9675, 25.8865]
  },
  "poi_ecology_xianling": {
    "id": "poi_ecology_xianling", "name": "仙灵瀑布", "local_name": "仙灵瀑布", "type": "ecology",
    "desc": "垂直120米，福建省内落差最大瀑布之一，中段有水帘古道，下有深潭，是自然探险和摄影胜地。",
    "location": "仙灵山", "images": [], "video": "", "recognizable": ["瀑布水流", "水帘古道"], "duration": "2小时", "open_time": "全年", "tips": "雨季注意安全，遵守导游指引", "related_knowledge": ["waterfall", "ecology"], "related_pois": [], "coords": [118.9550, 25.8900]
  },
   "poi_ecology_shuiku": {
    "id": "poi_ecology_shuiku", "name": "东里水库", "local_name": "东里水库", "type": "ecology",
    "desc": "东里村主要水源地，湖光山色，碧水蓝天，是休闲观光、生态教育的重要场所。",
    "location": "东里村北部", "images": [], "video": "", "recognizable": ["水库大坝", "湖面景观"], "duration": "1小时", "open_time": "全年", "tips": "禁止游泳和垂钓，保护水源", "related_knowledge": ["water_resource", "ecology"], "related_pois": ["poi_ecology_xianling"], "coords": [118.9680, 25.8950]
  },
  "poi_ecology_farm": {
    "id": "poi_ecology_farm", "name": "防癌功能农业基地", "local_name": "功能农业基地", "type": "ecology",
    "desc": "展示13种防癌功能作物，包括高花色苷黑米、高β胡萝卜素甘薯等，提供农业科普和采摘体验。",
    "location": "东里村南部", "images": [], "video": "", "recognizable": ["农作物标识", "农业设施"], "duration": "1.5小时", "open_time": "全年", "tips": "采摘活动需额外付费", "related_knowledge": ["agriculture", "health"], "related_pois": [], "coords": [118.9710, 25.8810]
  },
  "poi_ecology_orange": {
    "id": "poi_ecology_orange", "name": "百香果/黄金果园", "local_name": "特色果园", "type": "ecology",
    "desc": "种植百香果和黄金果等特色水果，提供果园观光、采摘体验和果品加工体验。",
    "location": "东里村东部", "images": [], "video": "", "recognizable": ["果树", "果园设施"], "duration": "1小时", "open_time": "3-11月", "tips": "果品季节性强，请提前咨询", "related_knowledge": ["agriculture", "fruit"], "related_pois": ["poi_ecology_farm"], "coords": [118.9750, 25.8825]
  },
   "poi_ecology_doumo": {
    "id": "poi_ecology_doumo", "name": "豆磨古寨", "local_name": "豆磨古寨", "type": "ecology",
    "desc": "明嘉靖年间抗倭历史遗址，位于山顶可俯瞰全村梯田与山林，是了解山地生态系统和抗倭历史的重要场所。",
    "location": "豆磨山", "images": [], "video": "", "recognizable": ["古寨遗址", "抗倭工事"], "duration": "1.5小时", "open_time": "全年", "tips": "山路较陡，需专业向导带领", "related_knowledge": ["history", "ecology"], "related_pois": ["poi_ecology_xianling"], "coords": [118.9580, 25.8920]
  },
  "poi_folk_hunqing": {
    "id": "poi_folk_hunqing", "name": "传统婚庆习俗体验", "local_name": "婚庆习俗", "type": "folk",
    "desc": "闽南传统婚庆仪式体验，包括\"新扇换旧扇\"\"过风炉\"等传统婚俗环节，展现闽南婚嫁文化。",
    "location": "东里村文化体验中心", "images": [], "video": "", "recognizable": ["传统服饰", "婚俗道具"], "duration": "1.5小时", "open_time": "全年", "tips": "可提前预约参与体验", "related_knowledge": ["folk", "marriage", "tradition"], "related_pois": [], "coords": [118.9665, 25.8860]
  },
  "poi_folk_heding": {
    "id": "poi_folk_heding", "name": "池头古民居群", "local_name": "池头古民居", "type": "folk",
    "desc": "传统闽南民居建筑群，展示闽南传统建筑工艺和民间生活文化，是了解侨乡文化的重要场所。",
    "location": "池头", "images": [], "video": "", "recognizable": ["闽南古建筑", "传统生活场景"], "duration": "1小时", "open_time": "全年", "tips": "保护古建筑，禁止破坏", "related_knowledge": ["architecture", "folk_culture"], "related_pois": [], "coords": [118.9640, 25.8840]
  },
  "poi_folk_yinglong": {
    "id": "poi_folk_yinglong", "name": "迎龙灯活动", "local_name": "迎龙灯", "type": "folk",
    "desc": "春节期间传统民俗活动，龙灯巡游、舞狮表演等传统民俗活动，展现闽南传统年俗文化。",
    "location": "东里村主要街道", "images": [], "video": "", "recognizable": ["龙灯", "舞狮"], "duration": "2小时", "open_time": "春节期间", "tips": "活动期间注意安全，遵守现场秩序", "related_knowledge": ["folk", "spring_festival", "dragon_dance"], "related_pois": [], "coords": [118.9670, 25.8850]
  }
};

export const ROUTES: Route[] = [
    {
        "id": "poi_route_red_light", "name": "红色革命追忆路线", "local_name": "轻量级红色路线", "type": "route_red",
        "desc": "深入了解村落的革命历史和文化遗迹，短小精炼的红色文化体验，适合学游、党团活动。",
        "location": "东里村红色文化区", "images": ["https://images.unsplash.com/photo-1574280359567-56c66a58395c?q=80&w=2070&auto=format&fit=crop"], "video": "", "recognizable": ["红色文化标识", "革命标语"],
        "duration": "3-4小时", "open_time": "全年", "tips": "团队活动请提前预约讲解服务", "related_knowledge": ["history"],
        "related_pois": ["poi_donglired_xinhaijinianguan001", "poi_donglired_jingyizhuang001", "poi_red_guntou", "poi_red_jiqing"],
        "route_config": {
            "type": "half_day", "difficulty": "easy", "target_audience": ["students", "party_building", "education"],
            "highlight": "红色文化体验", "service_items": ["guide_service", "educational_materials", "photography_service"]
        }
    },
    {
        "id": "poi_route_ecology_light", "name": "自然生态线路", "local_name": "生态休闲游", "type": "route_ecology",
        "desc": "亲近自然，体验原汁原味的乡村风光，轻松休闲的自然生态体验，适合家庭休闲。",
        "location": "东里村自然景观区", "images": ["https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=2069&auto=format&fit=crop"], "video": "", "recognizable": ["生态标识", "自然景观指示牌"],
        "duration": "3-4小时", "open_time": "全年", "tips": "建议穿着舒适的运动鞋", "related_knowledge": ["ecology", "landscape"],
        "related_pois": ["poi_ecology_shuiku", "poi_ecology_xianling", "poi_ecology_doumo"],
        "route_config": {
            "type": "half_day", "difficulty": "easy", "target_audience": ["families", "nature_lovers", "photography"],
            "theme": "山水东里·生态田园", "service_items": ["nature_guide", "photography_service", "natural_products"]
        }
    },
    {
        "id": "poi_route_foodie", "name": "美食体验线路", "local_name": "美食体验", "type": "route_food",
        "desc": "品尝地道的乡村美食和特色小吃，感受舌尖上的东里村。",
        "location": "东里村美食区", "images": ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop"], "video": "", "recognizable": [],
        "duration": "2-3小时", "open_time": "全年", "tips": "部分美食有季节性", "related_knowledge": ["folk", "culture"],
        "related_pois": ["poi_ecology_farm", "poi_ecology_orange"],
        "route_config": {
            "type": "short", "difficulty": "easy", "target_audience": ["foodies", "families"],
            "theme": "舌尖上的东里", "service_items": ["food_tasting", "cooking_class"]
        }
    }
];