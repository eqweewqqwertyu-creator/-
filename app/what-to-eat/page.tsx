"use client"

import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Utensils, Shuffle, Sparkles, MapPin, Settings, Loader2, Navigation, AlertCircle, X, Star, Coffee } from "lucide-react"
import { toast } from "sonner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Removed global import of AMapLoader to prevent SSR issues
// It will be imported dynamically inside useEffect and event handlers

const foodOptions = [
  "火锅", "烧烤", "麻辣烫", "串串香", "烤鱼", "酸菜鱼",
  "寿司", "拉面", "咖喱饭", "炸鸡", "汉堡", "披萨",
  "意面", "牛排", "沙拉", "轻食", "冒菜", "钵钵鸡",
  "螺蛳粉", "米线", "肉夹馍", "凉皮", "炒饭", "盖浇饭",
  "黄焖鸡", "猪脚饭", "隆江猪脚饭", "兰州拉面", "沙县小吃",
  "肯德基", "麦当劳", "必胜客", "赛百味", "汉堡王",
  "茶餐厅", "日料", "韩料", "泰餐", "越餐", "川菜",
  "湘菜", "粤菜", "东北菜", "新疆菜", "西北菜",
  "水饺", "馄饨", "包子", "粥", "生煎", "锅贴",
  "麻辣香锅", "干锅", "铁板烧", "自助餐", "烤肉",
  "海南鸡饭", "冬阴功汤", "部队锅", "石锅拌饭",
  "大盘鸡", "手抓饭", "羊肉汤", "胡辣汤", "烩面",
  "刀削面", "炸酱面", "热干面", "小面", "担担面",
  "肠粉", "云吞面", "烧腊", "煲仔饭", "潮汕牛肉火锅",
  "椰子鸡", "猪肚鸡", "酸汤鱼", "豆花鱼", "水煮鱼",
  "毛血旺", "辣子鸡", "口水鸡", "宫保鸡丁", "鱼香肉丝",
  "回锅肉", "红烧肉", "糖醋排骨", "小龙虾", "大闸蟹"
]

// Milk Tea Data
type MilkTeaItem = {
  name: string
  sugar: string
  price: string
}

const milkTeaData: Record<string, MilkTeaItem[]> = {
  "喜茶": [
    { name: "多肉葡萄", sugar: "少糖 (7分)", price: "18-19" },
    { name: "烤黑糖波波牛乳", sugar: "少糖 (7分)", price: "18-19" },
    { name: "多肉青提", sugar: "少糖 (7分)", price: "18-19" },
    { name: "酷黑莓桑", sugar: "少糖 (7分)", price: "18-19" },
    { name: "芝芝绿妍", sugar: "标准糖", price: "9-13" },
    { name: "鸭屎香柠香", sugar: "少糖", price: "15-18" },
    { name: "轻乳茶", sugar: "微糖", price: "15-18" },
    { name: "满杯红柚", sugar: "少糖", price: "18-20" },
    { name: "芋泥波波牛乳", sugar: "少糖", price: "18-20" },
    { name: "芝芝莓莓", sugar: "少糖", price: "19-22" },
    { name: "多肉芒芒甘露", sugar: "少糖", price: "18-20" },
    { name: "超大桶水果茶", sugar: "少糖", price: "20-25" }
  ],
  "奈雪的茶": [
    { name: "霸气芝士草莓", sugar: "少甜", price: "19-21" },
    { name: "霸气橙子", sugar: "少甜", price: "18-20" },
    { name: "鸭屎香宝藏茶", sugar: "少甜", price: "16-18" },
    { name: "金色山脉珍珠奶茶", sugar: "少甜", price: "15-18" },
    { name: "霸气玉油柑", sugar: "标准糖", price: "18-20" },
    { name: "霸气葡萄", sugar: "少甜", price: "18-20" },
    { name: "生椰拿铁", sugar: "不另外加糖", price: "16-19" },
    { name: "茉莉初雪", sugar: "微糖", price: "13-16" },
    { name: "霸气西柚", sugar: "少甜", price: "18-20" },
    { name: "杨枝甘露", sugar: "少甜", price: "18-20" },
    { name: "霸气水蜜桃", sugar: "少甜", price: "19-22" },
    { name: "芝士金骏眉", sugar: "微糖", price: "15-18" }
  ],
  "霸王茶姬": [
    { name: "伯牙绝弦", sugar: "标准糖", price: "16-20" },
    { name: "万里木兰", sugar: "标准糖", price: "16-20" },
    { name: "花田乌龙", sugar: "标准糖", price: "16-20" },
    { name: "青青糯山", sugar: "标准糖", price: "16-20" },
    { name: "寻香山茶", sugar: "标准糖", price: "16-20" },
    { name: "去云南·玫瑰普洱", sugar: "微糖", price: "16-20" },
    { name: "白雾红尘", sugar: "标准糖", price: "16-20" },
    { name: "春日桃桃", sugar: "标准糖", price: "18-22" },
    { name: "桂馥兰香", sugar: "标准糖", price: "16-20" },
    { name: "夏梦玫珑", sugar: "标准糖", price: "18-22" },
    { name: "千山雪·金丝小种", sugar: "微糖", price: "16-20" },
    { name: "醒时春山", sugar: "标准糖", price: "16-20" }
  ],
  "茶百道": [
    { name: "杨枝甘露", sugar: "微糖 (3分)", price: "16-18" },
    { name: "豆乳玉麒麟", sugar: "微糖 (3分)", price: "14-16" },
    { name: "招牌芋圆奶茶", sugar: "微糖 (3分)", price: "12-14" },
    { name: "西瓜啵啵", sugar: "微糖 (3分)", price: "14-16" },
    { name: "茉莉奶绿", sugar: "微糖 (3分)", price: "10-12" },
    { name: "乌漆嘛黑", sugar: "微糖", price: "15-18" },
    { name: "青提茉莉", sugar: "微糖", price: "15-18" },
    { name: "生椰大满贯", sugar: "微糖", price: "15-18" },
    { name: "超级水果茶", sugar: "微糖", price: "16-19" },
    { name: "黄金椰椰乌龙", sugar: "微糖", price: "13-15" },
    { name: "葡萄冻冻", sugar: "微糖", price: "15-17" },
    { name: "鲜芋青稞牛奶", sugar: "微糖", price: "14-16" }
  ],
  "古茗": [
    { name: "超A芝士葡萄", sugar: "微糖 (3分)", price: "16-18" },
    { name: "杨枝甘露", sugar: "微糖 (3分)", price: "14-16" },
    { name: "龙井香青团", sugar: "微糖 (3分)", price: "13-15" },
    { name: "布丁奶茶", sugar: "微糖 (3分)", price: "10-12" },
    { name: "百香果双响炮", sugar: "微糖 (3分)", price: "12-14" },
    { name: "芝士莓莓", sugar: "微糖", price: "16-19" },
    { name: "厚道芋泥奶茶", sugar: "微糖", price: "13-15" },
    { name: "桃气乌龙", sugar: "微糖", price: "12-15" },
    { name: "满杯红柚", sugar: "微糖", price: "13-15" },
    { name: "一颗柠檬茶", sugar: "微糖", price: "11-13" },
    { name: "阿华田", sugar: "无糖", price: "12-14" },
    { name: "生椰拿铁", sugar: "不另外加糖", price: "14-16" }
  ],
  "一点点": [
    { name: "四季春珍波椰", sugar: "微糖 (3分)", price: "13-15" },
    { name: "波霸奶茶", sugar: "微糖 (3分)", price: "11-13" },
    { name: "红茶玛奇朵", sugar: "微糖 (3分)", price: "13-15" },
    { name: "乌龙拿铁", sugar: "微糖 (3分)", price: "14-16" },
    { name: "阿华田", sugar: "无糖", price: "12-14" },
    { name: "冰淇淋红茶", sugar: "无糖", price: "13-16" },
    { name: "葡萄柚绿", sugar: "微糖", price: "13-15" },
    { name: "可可芭蕾", sugar: "微糖", price: "13-16" },
    { name: "养乐多绿", sugar: "微糖", price: "14-16" },
    { name: "焦糖奶茶", sugar: "微糖", price: "12-14" },
    { name: "燕麦奶茶", sugar: "微糖", price: "12-14" },
    { name: "纯抹茶", sugar: "微糖", price: "13-15" }
  ],
  "CoCo都可": [
    { name: "奶茶三兄弟", sugar: "微糖 (3分)", price: "13-15" },
    { name: "鲜芋青稞牛奶", sugar: "微糖 (3分)", price: "14-16" },
    { name: "百香果双响炮", sugar: "半糖 (5分)", price: "13-15" },
    { name: "茉莉奶茶", sugar: "微糖 (3分)", price: "10-12" },
    { name: "莓莓果茶", sugar: "微糖 (3分)", price: "14-16" },
    { name: "鲜百香双响炮", sugar: "少糖", price: "13-16" },
    { name: "铁观音珍珠奶茶", sugar: "微糖", price: "11-13" },
    { name: "星空葡萄", sugar: "微糖", price: "16-19" },
    { name: "红豆奶茶", sugar: "微糖", price: "10-12" },
    { name: "柠檬椰果益菌多", sugar: "微糖", price: "14-16" },
    { name: "芒果绿茶", sugar: "微糖", price: "12-14" },
    { name: "太妃榛果拿铁", sugar: "微糖", price: "15-18" }
  ],
  "蜜雪冰城": [
    { name: "冰鲜柠檬水", sugar: "正常糖", price: "4" },
    { name: "摩天脆脆", sugar: "标准", price: "3" },
    { name: "摇摇奶昔", sugar: "标准", price: "6" },
    { name: "珍珠奶茶", sugar: "半糖", price: "7" },
    { name: "棒打鲜橙", sugar: "正常糖", price: "6" },
    { name: "满杯百香果", sugar: "正常糖", price: "7" },
    { name: "草莓摇摇奶昔", sugar: "标准", price: "6" },
    { name: "黑糖珍珠奶茶", sugar: "半糖", price: "7" },
    { name: "芋圆葡萄", sugar: "正常糖", price: "8" },
    { name: "椰果奶茶", sugar: "半糖", price: "7" },
    { name: "芝士奶盖红茶", sugar: "半糖", price: "8" },
    { name: "森林玫果", sugar: "正常糖", price: "6" }
  ],
  "瑞幸咖啡": [
    { name: "生椰拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "厚乳拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "丝绒拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "橙C美式", sugar: "不另外加糖", price: "16-18" },
    { name: "碧螺知春拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "陨石拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "椰云拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "茉莉花香拿铁", sugar: "不另外加糖", price: "18-20" },
    { name: "标准美式", sugar: "不另外加糖", price: "13-15" },
    { name: "加浓美式", sugar: "不另外加糖", price: "15-17" },
    { name: "拿铁", sugar: "不另外加糖", price: "16-18" },
    { name: "焦糖玛奇朵", sugar: "不另外加糖", price: "18-20" }
  ],
  "益禾堂": [
    { name: "益禾烤奶", sugar: "微糖", price: "8-10" },
    { name: "薄荷奶绿", sugar: "微糖", price: "9-11" },
    { name: "泷珠奶茶", sugar: "微糖", price: "10-12" },
    { name: "西瓜沙冰", sugar: "微糖", price: "10-12" },
    { name: "蜜桃乌龙", sugar: "微糖", price: "9-11" },
    { name: "百香果双响炮", sugar: "微糖", price: "10-12" },
    { name: "杨枝甘露", sugar: "微糖", price: "13-15" },
    { name: "多肉葡萄", sugar: "微糖", price: "12-14" },
    { name: "芋泥波波奶茶", sugar: "微糖", price: "11-13" },
    { name: "翠峰茉莉", sugar: "微糖", price: "8-10" },
    { name: "日式抹茶", sugar: "微糖", price: "10-12" },
    { name: "奥利奥蛋糕奶茶", sugar: "微糖", price: "12-14" }
  ],
  "书亦燒仙草": [
    { name: "书亦烧仙草", sugar: "微糖", price: "12-14" },
    { name: "小苍兰奶茶", sugar: "微糖", price: "13-15" },
    { name: "杨枝甘露", sugar: "微糖", price: "15-17" },
    { name: "草莓啵啵酸奶", sugar: "微糖", price: "16-18" },
    { name: "葡萄芋圆冻冻", sugar: "微糖", price: "14-16" },
    { name: "半杯都是料", sugar: "微糖", price: "13-15" },
    { name: "黑糖珍珠奶茶", sugar: "微糖", price: "12-14" },
    { name: "牛魔王黑砖奶茶", sugar: "微糖", price: "13-15" },
    { name: "黄金珍奶", sugar: "微糖", price: "12-14" },
    { name: "超级水果茶", sugar: "微糖", price: "15-17" },
    { name: "芝士莓莓", sugar: "微糖", price: "16-18" },
    { name: "芋圆奶茶", sugar: "微糖", price: "11-13" }
  ],
  "沪上阿姨": [
    { name: "血糯米奶茶", sugar: "微糖", price: "11-13" },
    { name: "厚芋泥波波奶茶", sugar: "微糖", price: "14-16" },
    { name: "绿豆牛乳冰", sugar: "微糖", price: "12-14" },
    { name: "复古蛋糕奶茶", sugar: "微糖", price: "13-15" },
    { name: "超多肉葡萄", sugar: "微糖", price: "16-18" },
    { name: "杨枝甘露", sugar: "微糖", price: "15-17" },
    { name: "草莓桃桃茶", sugar: "微糖", price: "14-16" },
    { name: "满杯百香果", sugar: "微糖", price: "12-14" },
    { name: "手打柠檬茶", sugar: "少糖", price: "11-13" },
    { name: "波波奶茶", sugar: "微糖", price: "10-12" },
    { name: "奥利奥奶茶", sugar: "微糖", price: "12-14" },
    { name: "芝士奶盖红茶", sugar: "微糖", price: "13-15" }
  ],
  "The Alley鹿角巷": [
    { name: "黑糖鹿丸鲜奶", sugar: "固定甜度", price: "22-24" },
    { name: "小鹿出抹", sugar: "微糖", price: "20-22" },
    { name: "皇家九号奶茶", sugar: "微糖", price: "18-20" },
    { name: "白桃乌龙", sugar: "微糖", price: "18-20" },
    { name: "三巷奶茶", sugar: "微糖", price: "18-20" },
    { name: "盆栽奶茶", sugar: "微糖", price: "20-22" },
    { name: "雪绒黑糖鹿丸", sugar: "固定甜度", price: "24-26" },
    { name: "鹿丸可可鲜奶", sugar: "固定甜度", price: "22-24" },
    { name: "热带百香果绿", sugar: "微糖", price: "18-20" },
    { name: "金桔柠檬", sugar: "少糖", price: "16-18" },
    { name: "红茶拿铁", sugar: "微糖", price: "20-22" },
    { name: "茉莉奶绿", sugar: "微糖", price: "18-20" }
  ],
  "贡茶": [
    { name: "熊猫奶盖茶", sugar: "微糖", price: "15-18" },
    { name: "珍珠奶茶", sugar: "微糖", price: "13-15" },
    { name: "寒天爱玉", sugar: "微糖", price: "14-16" },
    { name: "格雷三兄弟", sugar: "微糖", price: "15-17" },
    { name: "奶盖乌龙茶", sugar: "微糖", price: "14-16" },
    { name: "奶盖红茶", sugar: "微糖", price: "14-16" },
    { name: "奶盖绿茶", sugar: "微糖", price: "14-16" },
    { name: "满杯百香果", sugar: "微糖", price: "15-17" },
    { name: "柠檬益菌多", sugar: "微糖", price: "16-18" },
    { name: "珍珠奶盖茶", sugar: "微糖", price: "16-18" },
    { name: "红豆奶茶", sugar: "微糖", price: "14-16" },
    { name: "芋香奶茶", sugar: "微糖", price: "14-16" }
  ],
  "快乐柠檬": [
    { name: "岩盐芝士绿茶", sugar: "微糖", price: "11-13" },
    { name: "蛋糕忌廉珍珠奶茶", sugar: "微糖", price: "13-15" },
    { name: "大满贯奶茶", sugar: "微糖", price: "12-14" },
    { name: "金桔柠檬茶", sugar: "少糖", price: "10-12" },
    { name: "奥利奥蛋糕奶茶", sugar: "微糖", price: "13-15" },
    { name: "手打柠檬红茶", sugar: "少糖", price: "11-13" },
    { name: "珍珠奶茶", sugar: "微糖", price: "10-12" },
    { name: "布丁奶茶", sugar: "微糖", price: "11-13" },
    { name: "红豆奶茶", sugar: "微糖", price: "11-13" },
    { name: "柠檬益菌多", sugar: "少糖", price: "13-15" },
    { name: "芒果绿茶", sugar: "微糖", price: "12-14" },
    { name: "草莓奶茶", sugar: "微糖", price: "13-15" }
  ],
  "7分甜": [
    { name: "杨枝甘露", sugar: "7分甜", price: "16-18" },
    { name: "芒果西米露", sugar: "7分甜", price: "14-16" },
    { name: "草莓多多", sugar: "7分甜", price: "16-18" },
    { name: "芝士多肉葡萄", sugar: "7分甜", price: "18-20" },
    { name: "手捣西瓜椰椰", sugar: "7分甜", price: "15-17" },
    { name: "满杯百香果", sugar: "7分甜", price: "14-16" },
    { name: "多肉桃桃", sugar: "7分甜", price: "16-18" },
    { name: "芝士莓莓", sugar: "7分甜", price: "18-20" },
    { name: "芒果酸奶", sugar: "7分甜", price: "15-17" },
    { name: "草莓酸奶", sugar: "7分甜", price: "16-18" },
    { name: "奥利奥奶茶", sugar: "7分甜", price: "13-15" },
    { name: "珍珠奶茶", sugar: "7分甜", price: "12-14" }
  ],
  "百分茶": [
    { name: "竹香乌龙", sugar: "微糖", price: "15-17" },
    { name: "手舂肉肉葡萄", sugar: "微糖", price: "18-20" },
    { name: "栗子奶奶", sugar: "微糖", price: "16-18" },
    { name: "茉莉奶绿", sugar: "微糖", price: "14-16" },
    { name: "西瓜椰椰", sugar: "微糖", price: "16-18" },
    { name: "多肉桃桃", sugar: "微糖", price: "18-20" },
    { name: "满杯红柚", sugar: "微糖", price: "16-18" },
    { name: "芝士莓莓", sugar: "微糖", price: "18-20" },
    { name: "芒果芝士", sugar: "微糖", price: "17-19" },
    { name: "奥利奥奶茶", sugar: "微糖", price: "15-17" },
    { name: "珍珠奶茶", sugar: "微糖", price: "13-15" },
    { name: "红豆奶茶", sugar: "微糖", price: "13-15" }
  ],
  "KOI Thé": [
    { name: "黄金珍奶", sugar: "微糖", price: "16-19" },
    { name: "芋圆红茶拿铁", sugar: "微糖", price: "20-23" },
    { name: "饼干奶茶", sugar: "微糖", price: "18-21" },
    { name: "玛奇朵红茶", sugar: "微糖", price: "15-18" },
    { name: "珍珠奶茶", sugar: "微糖", price: "14-17" },
    { name: "波霸奶茶", sugar: "微糖", price: "14-17" },
    { name: "红茶拿铁", sugar: "微糖", price: "18-21" },
    { name: "绿茶拿铁", sugar: "微糖", price: "18-21" },
    { name: "乌龙拿铁", sugar: "微糖", price: "18-21" },
    { name: "芒果绿茶", sugar: "微糖", price: "16-19" },
    { name: "养乐多绿茶", sugar: "微糖", price: "17-20" },
    { name: "柠檬红茶", sugar: "微糖", price: "15-18" }
  ],
  "machimachi": [
    { name: "奶酪奶茶", sugar: "微糖", price: "26-30" },
    { name: "烤布蕾奶茶", sugar: "微糖", price: "22-26" },
    { name: "草莓鲜奶", sugar: "微糖", price: "28-32" },
    { name: "芝士野莓", sugar: "微糖", price: "24-28" },
    { name: "静冈抹茶奶酪", sugar: "微糖", price: "26-30" },
    { name: "铁观音奶酪", sugar: "微糖", price: "26-30" },
    { name: "日月潭红茶奶酪", sugar: "微糖", price: "26-30" },
    { name: "梅子绿茶冻饮", sugar: "微糖", price: "20-24" },
    { name: "草莓牛奶", sugar: "微糖", price: "28-32" },
    { name: "芒果牛奶", sugar: "微糖", price: "28-32" },
    { name: "巧克力牛奶", sugar: "微糖", price: "26-30" },
    { name: "珍珠红茶拿铁", sugar: "微糖", price: "24-28" }
  ],
  "700cc": [
    { name: "芒果蛋蜜汁", sugar: "标准糖", price: "12-14" },
    { name: "天然苏打水", sugar: "无糖", price: "4-6" },
    { name: "珍珠奶茶", sugar: "微糖", price: "8-10" },
    { name: "苏打红茶", sugar: "少糖", price: "6-8" },
    { name: "百香果双响炮", sugar: "少糖", price: "10-12" },
    { name: "鲜柠檬水", sugar: "标准糖", price: "4-6" },
    { name: "杨枝甘露", sugar: "微糖", price: "13-15" },
    { name: "草莓酸奶", sugar: "微糖", price: "12-14" },
    { name: "红豆布丁奶茶", sugar: "微糖", price: "9-11" },
    { name: "金桔柠檬", sugar: "少糖", price: "8-10" },
    { name: "满杯百香果", sugar: "少糖", price: "10-12" },
    { name: "葡萄冻冻", sugar: "微糖", price: "12-14" }
  ]
}

// API Configuration
// NOTE: In a real production environment, securityJsCode should not be exposed on the client side.
// It is recommended to use a proxy server or configure domain whitelisting in the AMap console.
const AMAP_CONFIG = {
  key: "c062b54c8a38e7947b33a5707e06e6c4",
  securityJsCode: "ca928322e2d8b9e8816c6a7bb29c3fa4"
}

export default function WhatToEatPage() {
  // --- Common State ---
  const [activeTab, setActiveTab] = useState("random")
  const [activeCategory, setActiveCategory] = useState("全部")

  // --- Random Mode State ---
  const [selectedFood, setSelectedFood] = useState<string | null>(null)
  const [selectedMilkTea, setSelectedMilkTea] = useState<{brand: string, item: MilkTeaItem} | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [displayFood, setDisplayFood] = useState("今天吃什么？")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")

  // --- Location Mode State ---
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [amapLoaded, setAmapLoaded] = useState(false)
  const [restaurants, setRestaurants] = useState<any[]>([])
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showResultDialog, setShowResultDialog] = useState(false)

  // --- Initialize Map ---
  useEffect(() => {
    // Check if window is defined (client-side)
    if (typeof window === "undefined") return;

    // Set security config global
    ;(window as any)._AMapSecurityConfig = {
      securityJsCode: AMAP_CONFIG.securityJsCode,
    }

    // Only load AMap if we are in location mode (lazy load) or if it's not loaded yet
    // But here we load it on mount to be ready
    if (!(window as any).AMap) {
       // Dynamic import usage
       import('@amap/amap-jsapi-loader').then((AMapLoaderModule) => {
          AMapLoaderModule.load({
            key: AMAP_CONFIG.key,
            version: "2.0",
            plugins: ["AMap.PlaceSearch", "AMap.Geolocation"],
          })
            .then((AMap) => {
              setAmapLoaded(true)
              console.log("AMap loaded")
            })
            .catch((e) => {
              console.error(e)
            })
       })
    } else {
        setAmapLoaded(true)
    }

    return () => {
      // Cleanup if needed
    }
  }, [])

  // --- Helper Functions ---
  const getFilteredFoodOptions = (category: string) => {
    if (category === "全部") return foodOptions
    if (category === "美食") {
      return foodOptions
    }
    // "奶茶" category logic is handled separately in rollFood
    return foodOptions
  }

  // --- Random Mode Logic ---
  const rollFood = () => {
    if (isRolling) return
    setIsRolling(true)
    setSelectedFood(null)
    setSelectedMilkTea(null)
    
    // Logic for Milk Tea
    if (activeCategory === "奶茶") {
      let count = 0
      const maxCount = 20
      
      // Filter brands if specific brand selected
      const brands = selectedBrand === "all" ? Object.keys(milkTeaData) : [selectedBrand]
      
      const interval = setInterval(() => {
        // Randomly pick a brand
        const randomBrand = brands[Math.floor(Math.random() * brands.length)]
        // Randomly pick an item from that brand
        const items = milkTeaData[randomBrand]
        const randomItem = items[Math.floor(Math.random() * items.length)]
        
        setDisplayFood(`${randomBrand} · ${randomItem.name}`)
        count++
        
        if (count >= maxCount) {
          clearInterval(interval)
          // Final selection
          const finalBrand = brands[Math.floor(Math.random() * brands.length)]
          const finalItems = milkTeaData[finalBrand]
          const finalItem = finalItems[Math.floor(Math.random() * finalItems.length)]
          
          setDisplayFood(`${finalBrand} · ${finalItem.name}`)
          setSelectedMilkTea({ brand: finalBrand, item: finalItem })
          setIsRolling(false)
        }
      }, 100)
      return
    }

    // Logic for other categories
    const options = getFilteredFoodOptions(activeCategory)
    let count = 0
    const maxCount = 20
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * options.length)
      setDisplayFood(options[randomIndex])
      count++
      if (count >= maxCount) {
        clearInterval(interval)
        const finalIndex = Math.floor(Math.random() * options.length)
        const finalFood = options[finalIndex]
        setDisplayFood(finalFood)
        setSelectedFood(finalFood)
        setIsRolling(false)
      }
    }, 100)
  }

  const filterRestaurants = (category: string) => {
    if (category === "全部") return restaurants
    if (category === "奶茶") {
      return restaurants.filter(r => {
        const type = r.type || "";
        const name = r.name || "";
        const tags = [type, name].join(" ");
        return /甜品|奶茶|咖啡|冰淇淋|蛋糕|烘焙|饮品|茶饮|果汁|冷饮|面包|糕点|蜜雪冰城|瑞幸|星巴克|喜茶|奈雪|CoCo|一点点|古茗|茶百道|书亦燒仙草|益禾堂|700cc/.test(tags)
      })
    }
    if (category === "美食") {
      return restaurants.filter(r => {
        const type = r.type || "";
        const name = r.name || "";
        const tags = [type, name].join(" ");
        return !/甜品|奶茶|咖啡|冰淇淋|蛋糕|烘焙|饮品|茶饮|果汁|冷饮|面包|糕点|蜜雪冰城|瑞幸|星巴克|喜茶|奈雪|CoCo|一点点|古茗|茶百道|书亦燒仙草|益禾堂|700cc/.test(tags)
      })
    }
    return restaurants
  }

  const filteredRestaurants = filterRestaurants(activeCategory)

  // --- Location Mode Logic ---
  const getLocationAndSearch = () => {
    // Ensure window and AMap are available
    if (typeof window === 'undefined') return

    // If AMap is not loaded, try to load it first
    if (!amapLoaded || !(window as any).AMap) {
       toast.info("正在加载地图组件...")
       import('@amap/amap-jsapi-loader').then((AMapLoaderModule) => {
          AMapLoaderModule.load({
            key: AMAP_CONFIG.key,
            version: "2.0",
            plugins: ["AMap.PlaceSearch", "AMap.Geolocation"],
          }).then(() => {
              setAmapLoaded(true)
              // Retry search after load
              setTimeout(() => getLocationAndSearch(), 500)
          }).catch(() => {
              toast.error("地图加载失败，请检查网络")
          })
       })
       return
    }

    setLoadingLocation(true)
    setLocationError(null)
    setRestaurants([])
    setSelectedRestaurant(null)
    
    const AMap = (window as any).AMap
    
    const geolocation = new AMap.Geolocation({
      enableHighAccuracy: true,
      timeout: 10000,
      zoomToAccuracy: true,
    })

    geolocation.getCurrentPosition((status: string, result: any) => {
      if (status === 'complete') {
        const { lng, lat } = result.position
        console.log("Location:", lng, lat)
        searchNearby(lng, lat)
      } else {
        setLoadingLocation(false)
        console.error("Location error:", result)
        setLocationError("定位失败，请确保已允许浏览器获取位置权限，或者检查网络连接。")
        toast.error("获取定位失败")
      }
    })
  }

  const searchNearby = (lng: number, lat: number) => {
    // Ensure AMap is available
    if (typeof window === 'undefined' || !(window as any).AMap) return

    const AMap = (window as any).AMap
    const placeSearch = new AMap.PlaceSearch({
      type: '餐饮服务|快餐厅|冷饮店|咖啡厅|茶艺馆|甜品店|糕点店|面包房',
      pageSize: 50, // 单页最大50
      pageIndex: 1,
      extensions: 'all',
      autoFitView: true,
    })

    // 分页获取更多数据，这里简单获取前6页共300条
    let allPois: any[] = []
    
    const fetchPage = (page: number) => {
      placeSearch.setPageIndex(page)
      placeSearch.searchNearBy('', [lng, lat], 1000, (status: string, result: any) => {
        if (status === 'complete' && result.info === 'OK') {
          const pois = result.poiList.pois.map((poi: any) => ({
            ...poi,
            rating: poi.biz_ext?.rating || poi.biz_ext?.score || (poi.rating && Array.isArray(poi.rating) ? poi.rating[0] : poi.rating) || "暂无"
          }))
          allPois = [...allPois, ...pois]
          
          // 如果还有下一页且未达到上限（例如6页），继续获取
          if (pois.length === 50 && page < 6) {
            fetchPage(page + 1)
          } else {
            // 获取完毕，更新状态
            setLoadingLocation(false)
            if (allPois.length > 0) {
              setRestaurants(allPois)
              toast.success(`找到了周边 ${allPois.length} 家餐厅`)
            } else {
              setLocationError("附近 1000 米内没有找到餐厅，试试换个地方？")
              toast.warning("附近没有找到餐厅")
            }
          }
        } else {
          // 如果第一页就失败，报错；否则显示已获取的数据
          if (page === 1) {
            setLoadingLocation(false)
            setLocationError("搜索周边餐厅失败，请稍后重试。")
            toast.error("搜索失败")
          } else {
            setLoadingLocation(false)
            setRestaurants(allPois)
            toast.success(`找到了周边 ${allPois.length} 家餐厅`)
          }
        }
      })
    }

    fetchPage(1)
  }

  const pickRestaurant = () => {
    const list = filteredRestaurants.length > 0 ? filteredRestaurants : restaurants
    if (list.length === 0) return
    
    setIsRolling(true)
    setSelectedRestaurant(null)
    setShowResultDialog(true)
    
    let count = 0
    const maxCount = 20
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * list.length)
      // Just visually select one
      setSelectedRestaurant(list[randomIndex])
      count++
      if (count >= maxCount) {
        clearInterval(interval)
        const finalIndex = Math.floor(Math.random() * list.length)
        setSelectedRestaurant(list[finalIndex])
        setIsRolling(false)
      }
    }, 50)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent rounded-full blur-[100px]" />
        </div>

        <div className="z-10 w-full max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              {activeCategory === "奶茶" ? "今日喝什么" : "今天吃什么"}
            </h1>
            <p className="text-muted-foreground text-lg">
              {activeCategory === "奶茶" ? "不再纠结喝什么，随机选一杯" : "解决选择困难症，让命运决定你的下一餐"}
            </p>
          </div>

          <Tabs defaultValue="random" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="random">🎲 随机选{activeCategory === "奶茶" ? "饮品" : "菜"}</TabsTrigger>
              <TabsTrigger value="nearby">📍 周边{activeCategory === "奶茶" ? "店铺" : "美食"}</TabsTrigger>
            </TabsList>

            {/* --- Random Mode Tab --- */}
            <TabsContent value="random" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-md mx-auto">
              {/* Random Mode Category Filter */}
              <div className="flex flex-col items-center gap-4 mb-4">
                <div className="flex gap-2 p-1 bg-muted/50 rounded-full">
                  {["全部", "美食", "奶茶"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat)
                        setSelectedFood(null)
                        setSelectedMilkTea(null)
                        setDisplayFood(cat === "奶茶" ? "今天喝什么？" : "今天吃什么？")
                      }}
                      className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeCategory === cat
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {activeCategory === "奶茶" && (
                  <div className="w-48 animate-in fade-in slide-in-from-top-2">
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择品牌 (全部)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部品牌</SelectItem>
                        {Object.keys(milkTeaData).map(brand => (
                          <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <Card className="border-2 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                <CardContent className="p-12 flex flex-col items-center justify-center min-h-[300px]">
                  <div className="text-center transition-all duration-300">
                    {activeCategory === "奶茶" ? (
                      <Coffee className="w-16 h-16 mx-auto mb-6 text-primary opacity-80" />
                    ) : (
                      <Utensils className="w-16 h-16 mx-auto mb-6 text-primary opacity-80" />
                    )}
                    
                    <div className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-2 min-h-[4rem] flex items-center justify-center break-words max-w-full px-4">
                      {displayFood}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  onClick={rollFood} 
                  disabled={isRolling}
                  className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {isRolling ? (
                    <Shuffle className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-5 w-5" />
                  )}
                  {isRolling ? "正在选择..." : (selectedFood || selectedMilkTea ? "再抽一次" : "帮我选一个")}
                </Button>
              </div>

              {selectedFood && !isRolling && activeCategory !== "奶茶" && (
                <div className="text-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <p className="text-muted-foreground text-lg">
                    决定好了！今天就吃 <span className="font-bold text-foreground text-2xl mx-2">{selectedFood}</span> 吧！
                  </p>
                </div>
              )}

              {selectedMilkTea && !isRolling && activeCategory === "奶茶" && (
                <div className="text-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
                  <p className="text-muted-foreground text-lg">
                    决定好了！今天就喝 <span className="font-bold text-foreground text-2xl mx-2">{selectedMilkTea.item.name}</span>
                  </p>
                  
                  <div className="bg-card border border-border rounded-xl p-6 max-w-sm mx-auto shadow-sm text-left space-y-3">
                    <div className="flex justify-between items-center border-b border-border/50 pb-2">
                      <span className="text-muted-foreground">品牌</span>
                      <span className="font-bold text-lg">{selectedMilkTea.brand}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-border/50 pb-2">
                      <span className="text-muted-foreground">参考价格</span>
                      <span className="font-medium">¥{selectedMilkTea.item.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">推荐甜度</span>
                      <span className="font-medium text-primary">{selectedMilkTea.item.sugar}</span>
                    </div>
                    <p className="text-xs text-muted-foreground text-center pt-2 mt-2 border-t border-border/50">
                      * 价格仅供参考 (数据来源: 2024年Q2)
                    </p>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* --- Location Mode Tab --- */}
            <TabsContent value="nearby" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">周边餐厅列表</h3>
              </div>

              {/* Category Filter */}
              {restaurants.length > 0 && (
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-2 mb-2 border-b border-border/50">
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {["全部", "美食", "奶茶"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                          activeCategory === cat
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <Card className="border-2 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden h-[500px] flex flex-col">
                <CardContent className="p-0 flex-1 flex flex-col h-full">
                  {restaurants.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-6">
                      {loadingLocation ? (
                        <div className="flex flex-col items-center space-y-4">
                          <Loader2 className="w-12 h-12 text-primary animate-spin" />
                          <p className="text-muted-foreground">正在获取定位并搜索周边餐厅...</p>
                        </div>
                      ) : locationError ? (
                        <div className="flex flex-col items-center space-y-4">
                          <AlertCircle className="w-12 h-12 text-destructive opacity-80" />
                          <p className="text-destructive font-medium">{locationError}</p>
                          <Button variant="outline" onClick={getLocationAndSearch}>重试</Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center space-y-4">
                          <Navigation className="w-16 h-16 text-primary opacity-20" />
                          <div className="space-y-2">
                            <h3 className="font-semibold text-xl">准备就绪</h3>
                            <p className="text-muted-foreground">点击下方按钮开始搜索周边 1000 米的美食</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <ScrollArea className="h-full w-full p-4">
                      {filteredRestaurants.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-4">
                          <Utensils className="w-12 h-12 opacity-20" />
                          <p>该分类暂无商家</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-300">
                          {filteredRestaurants.map((restaurant, index) => (
                            <div 
                              key={index} 
                              className="p-4 rounded-xl border border-border bg-card/40 hover:bg-accent/10 transition-colors flex flex-col justify-between gap-2"
                            >
                              <div>
                                <div className="flex justify-between items-start">
                                  <h4 className="font-bold text-lg truncate max-w-[160px]">{restaurant.name}</h4>
                                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-500/10 px-1.5 py-0.5 rounded">
                                    <Star className="w-3 h-3 fill-amber-500" />
                                    <span>{restaurant.rating}</span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                                    {restaurant.type.split(';')[2] || restaurant.type.split(';')[1] || '餐饮'}
                                  </span>
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                                    {restaurant.distance}m
                                  </span>
                                </div>
                              </div>
                              <div className="text-sm text-muted-foreground mt-2">
                                <p className="line-clamp-1">📍 {restaurant.address}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </ScrollArea>
                  )}
                </CardContent>
              </Card>

              <div className="flex justify-center gap-4">
                {restaurants.length === 0 ? (
                  <Button 
                    size="lg" 
                    onClick={getLocationAndSearch} 
                    disabled={loadingLocation}
                    className="w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-lg"
                  >
                    {loadingLocation ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        定位中...
                      </>
                    ) : (
                      <>
                        <Navigation className="mr-2 h-5 w-5" />
                        搜索周边餐厅
                      </>
                    )}
                  </Button>
                ) : (
                  <div className="flex gap-3 w-full sm:w-auto justify-center">
                    <Button 
                      variant="outline"
                      size="lg" 
                      onClick={getLocationAndSearch} 
                      disabled={isRolling}
                      className="py-6 rounded-full"
                    >
                      刷新位置
                    </Button>
                    <Button 
                      size="lg" 
                      onClick={pickRestaurant} 
                      disabled={isRolling}
                      className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      {isRolling ? (
                        <Shuffle className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-5 w-5" />
                      )}
                      {isRolling ? "正在选择..." : "帮我选一家"}
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Dialog open={showResultDialog} onOpenChange={setShowResultDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>命运的选择</DialogTitle>
            <DialogDescription>
              这就是你的下一餐！
            </DialogDescription>
          </DialogHeader>
          {selectedRestaurant && (
            <div className="flex flex-col items-center text-center space-y-6 py-6">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center animate-in zoom-in-50 duration-500">
                <Utensils className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">{selectedRestaurant.name}</h2>
                <div className="flex justify-center gap-2 items-center">
                  <span className="text-accent-foreground font-medium bg-accent/20 px-3 py-1 rounded-full text-sm">
                    {selectedRestaurant.type.split(';')[2] || selectedRestaurant.type.split(';')[1] || '餐饮'}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-500/10 px-2 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{selectedRestaurant.rating}</span>
                  </div>
                  <span className="text-muted-foreground bg-muted px-3 py-1 rounded-full text-sm">
                    {selectedRestaurant.distance} 米
                  </span>
                </div>
              </div>
              <div className="w-full bg-muted/30 p-4 rounded-xl text-left space-y-2 text-sm text-muted-foreground">
                <p>📍 地址：{selectedRestaurant.address}</p>
                {selectedRestaurant.tel && <p>📞 电话：{selectedRestaurant.tel}</p>}
              </div>
            </div>
          )}
          <DialogFooter className="sm:justify-center">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => setShowResultDialog(false)}>
              好的，这就去吃！
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  )
}
