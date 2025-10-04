// 卡片栏社交信息
import { gitee, email, WhatsApp, telegram } from "../theme/icon/icons";

export const SocialDate = [
  {
    name: "Gitee",
    icon: gitee, 
    iconType: "component", // 指定为图片类型
    link: "https://gitee.com/SeasirHyde/teek-hyde"
  },
  {
    name: "邮件",
    icon: email, 
    iconType: "component",
    link: "mailto:seasir666@gmail.com"
  },
  {
    name: "WhatsApp",
    icon: WhatsApp, 
    iconType: "component", // 指定为图片类型
    link: "https://api.whatsapp.com/send/?phone=13527063419&text=Hello"
  },
  {
    name: "telegram",
    icon: telegram, 
    iconType: "component", // 指定为图片类型
    link: "https://t.me/seasir_Bot"
  }
];