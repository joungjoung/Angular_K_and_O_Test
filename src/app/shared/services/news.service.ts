import { Injectable } from '@angular/core';
import { ItemNew } from '../models/item-new';

@Injectable({
  providedIn: 'root',
})
export class NewsService {
  private items0: ItemNew[] = [
    {
      Newsid: 1,
      NameNews: 'ข่าวประชาสัมพันธ์ 1',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 1',
      Status: true,
      UpdatedDate: '01/01/2024',
      ButtonView: true,
      ButtonEdit: true,
      ButtonDelete: true
    },
    {
      Newsid: 2,
      NameNews: 'ข่าวประชาสัมพันธ์ 2',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 2',
      Status: false,
      UpdatedDate: '2024-01-02T10:00:00',
      ButtonView: false,
      ButtonEdit: false,
      ButtonDelete: false 
    },
    {
      Newsid: 3,
      NameNews: 'ข่าวประชาสัมพันธ์ 3',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 3',
      Status: true,
      UpdatedDate: '2024-01-03T10:00:00',
      ButtonView: true,
      ButtonEdit: false,
      ButtonDelete: true
    },
    { 
      Newsid: 4,
      NameNews: 'ข่าวประชาสัมพันธ์ 4',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 4',
      Status: false,
      UpdatedDate: '2024-01-04T10:00:00',
      ButtonView: false,
      ButtonEdit: true,
      ButtonDelete: false
    },
    {
      Newsid: 5,
      NameNews: 'ข่าวประชาสัมพันธ์ 5',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 5',
      Status: true,
      UpdatedDate: '2024-01-05T10:00:00',
      ButtonView: true,
      ButtonEdit: true,
      ButtonDelete: false
    },
    {
      Newsid: 6,
      NameNews: 'ข่าวประชาสัมพันธ์ 6',
      Detail: 'รายละเอียดข่าวประชาสัมพันธ์ 6',
      Status: false,
      UpdatedDate: '2024-01-06T10:00:00',
      ButtonView: false,
      ButtonEdit: false,
      ButtonDelete: true
    }
  ];

  private items: ItemNew[] = [
    {
        Newsid: 4,
        NameNews: "asd",
        Detail: "asd",
        Status: true,
        UpdatedDate: "2021-12-26T16:03:12",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 5,
        NameNews: "ddd",
        Detail: "สำนักงานคณะกรรมการส่งเสริมการลงทุน (สกท.) มีหนังสือที่ นร ๑๓๐๙/๑๒๔๑๖ \nลงวันที่ ๑๙ ตุลาคม ๒๕๖๔ เรื่อง ขอทราบความเห็นในกิจการซ่อมรถไฟ หรือชิ้นส่วนหรืออุปกรณ์สำหรับระบบราง เพื่อขอทราบความเห็น ขร. โครงการซ่อมบำรุงระบบจ่ายไฟฟ้าเหนือขบวนรถไฟฟ้าและสถานีจ่ายกระแสไฟฟ้าเป็นกิจการซ่อมบำรุงหนัก (OVERHAUL) และ/หรือการซ่อมแซม (REPAIR) เป็นกิจการใช้เทคโนโลยีชั้นสูง หรือไม่อย่างไร (เอกสารแนบ ๑) ",
        Status: true,
        UpdatedDate: "2021-12-27T13:35:29",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 8,
        NameNews: "ประกาศ",
        Detail: "ทดสอบ 1....................................................................................................................................................................\nทดสอบ 2..................................................................................................................................................................\nทดสอบ 3..................................................................................................................................................................",
        Status: true,
        UpdatedDate: "2021-12-27T14:42:39",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 13,
        NameNews: "ทดสอบ",
        Detail: "ทดสอบ123",
        Status: true,
        UpdatedDate: "2022-01-05T09:32:48",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 16,
        NameNews: "ทดสอบกก",
        Detail: "กก",
        Status: true,
        UpdatedDate: "2022-01-05T09:32:59",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 17,
        NameNews: "ข่าวใหม่",
        Detail: "ข่าวด่วนนนนนนนนนนนนนนนนนนนนนนนนนนนนนนนนนัน",
        Status: true,
        UpdatedDate: "2022-01-26T09:36:41",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 18,
        NameNews: "ข่าว",
        Detail: "ใหม่",
        Status: true,
        UpdatedDate: "2022-01-17T15:15:44",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 19,
        NameNews: "ติดตามข่าวทันเหตุการณ์",
        Detail: "1.เทส\n2.เทส\n3.เทส",
        Status: true,
        UpdatedDate: "2022-01-18T15:19:42",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    },
    {
        Newsid: 20,
        NameNews: "แจ้งเรื่องการลงทะเบียนฉีดวัคซีน",
        Detail: "แจ้งเรื่องการลงทะเบียนฉีดวัคซีน สามารถลงทะเบียนได้จากช่องทางไหนบ้าง\r\n- True move\r\n- DTAC\r\n- AIS",
        Status: true,
        UpdatedDate: "2022-01-25T16:08:59",
        ButtonView: true,
        ButtonEdit: true,
        ButtonDelete: true
    }
  ];

  constructor() {
    this.loadItems();
  }

  loadItems() {
    // Placeholder for loading items from an API or other source
  }

  getItems(): ItemNew[] {
    return this.items;
  }

  getItemById(id: number): ItemNew | undefined {
    return this.items.find(item => item.Newsid === id);
  }

  editStatus(id: number, newStatus: boolean): void {
    const item = this.items.find(i => i.Newsid === id);
    if (item) {
      item.Status = newStatus;
    }
  }
}
