import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Target,
  TrendingUp,
  Calendar,
  Flame,
  Trophy,
  RotateCcw,
  Save,
} from 'lucide-react';

// ─── DATA ───────────────────────────────────────────────────────────────────

const ROADMAP = [
  {
    month: 1,
    label: 'เดือน 1',
    hsk: 'HSK 1',
    theme: 'Foundation — Survival Chinese',
    color: '#16a34a',
    bg: '#f0fdf4',
    weeks: [
      {
        week: 1,
        label: 'Week 1',
        focus: 'Pinyin & Tones + Numbers',
        days: [
          {
            day: 1,
            tasks: [
              'ฝึก Pinyin initials & finals ทั้งหมด',
              'เรียนโทนเสียง 4 โทน + neutral tone',
              'Anki: 7 คำใหม่ (สี, ตัวเลข 1-10)',
            ],
          },
          {
            day: 2,
            tasks: [
              'ทบทวน Pinyin จาก Day 1',
              'เรียนตัวเลข 11-100',
              'Anki: 7 คำใหม่ (วันในสัปดาห์)',
            ],
          },
          {
            day: 3,
            tasks: [
              'ประโยคแนะนำตัว: 我叫…我是…',
              'Anki: 7 คำใหม่ (ครอบครัว)',
              'เขียนตัวอักษรมือ: 我 你 他 她',
            ],
          },
          {
            day: 4,
            tasks: [
              'Grammar: ประโยค S+V+O พื้นฐาน',
              'Anki: 7 คำใหม่ (สถานที่)',
              'ฝึกพูดออกเสียงประโยคแนะนำตัว',
            ],
          },
          {
            day: 5,
            tasks: [
              'Grammar: การปฏิเสธด้วย 不 (bù)',
              'Anki: 7 คำใหม่ (อาหาร)',
              'เขียนตัวอักษร: 不 是 有 没',
            ],
          },
          {
            day: 6,
            tasks: [
              'Grammar: คำถามด้วย 吗 (ma)',
              'Anki: 7 คำใหม่ (สี)',
              'ฝึกถาม-ตอบ 5 ประโยค',
            ],
          },
          {
            day: 7,
            tasks: [
              'ทบทวน Week 1 ทั้งหมด',
              'Anki: Review all cards due',
              'จดบันทึกจุดที่ยังสับสน',
            ],
          },
        ],
      },
      {
        week: 2,
        label: 'Week 2',
        focus: 'Daily Life Vocabulary',
        days: [
          {
            day: 8,
            tasks: [
              'Grammar: คำถาม 呢 (ne)',
              'Anki: 7 คำใหม่ (กริยาพื้นฐาน)',
              'ฝึกบทสนทนาสั้น: ถามสารทุกข์',
            ],
          },
          {
            day: 9,
            tasks: [
              'Measure words: 个 本 张 杯',
              'Anki: 7 คำใหม่ (ของใช้ประจำวัน)',
              'เขียนประโยค 3 ประโยคโดยใช้ measure words',
            ],
          },
          {
            day: 10,
            tasks: [
              'Time: 今天 明天 昨天 + 几点',
              'Anki: 7 คำใหม่ (เวลา)',
              'บอกเวลาปัจจุบันเป็นภาษาจีน',
            ],
          },
          {
            day: 11,
            tasks: [
              'Grammar: ประโยค 是 (shì) ทั้งบวกและลบ',
              'Anki: 7 คำใหม่ (สถานที่)',
              'ฝึก: 这是什么? 那是什么?',
            ],
          },
          {
            day: 12,
            tasks: [
              'Listening: Chinese Pod Newbie EP.1-3',
              'Anki: 7 คำใหม่ (交通/การเดินทาง)',
              'Shadow ประโยคที่ฟังได้',
            ],
          },
          {
            day: 13,
            tasks: [
              'Grammar: 有 (yǒu) บอกการมีอยู่',
              'Anki: 7 คำใหม่',
              'เขียนบรรยายห้องของตัวเอง 3 ประโยค',
            ],
          },
          {
            day: 14,
            tasks: [
              'ทบทวน Week 2 ทั้งหมด',
              'Mini quiz ตัวเอง: ตั้งคำถาม 10 ข้อ',
              'Anki: Review all cards due',
            ],
          },
        ],
      },
      {
        week: 3,
        label: 'Week 3',
        focus: 'Conversation Practice',
        days: [
          {
            day: 15,
            tasks: [
              'บทสนทนา: ที่ร้านอาหาร',
              'Anki: 7 คำใหม่ (เมนูอาหาร)',
              'ฝึกสั่งอาหารเป็นภาษาจีน',
            ],
          },
          {
            day: 16,
            tasks: [
              'บทสนทนา: การนับเงินและซื้อของ',
              'Anki: 7 คำใหม่ (ตัวเลขเงิน)',
              'ฝึกพูดราคา: 多少钱?',
            ],
          },
          {
            day: 17,
            tasks: [
              'Grammar: ประโยคคำถาม 谁 什么 哪里',
              'Anki: 7 คำใหม่',
              'เขียน 5 คำถามโดยใช้ question words',
            ],
          },
          {
            day: 18,
            tasks: [
              'Listening: Chinese Pod Newbie EP.4-6',
              'Anki: 7 คำใหม่',
              'Shadow และจดศัพท์ใหม่',
            ],
          },
          {
            day: 19,
            tasks: [
              'Writing: เขียน 20 อักษรที่ใช้บ่อยที่สุด',
              'Anki: 7 คำใหม่',
              'ทบทวน stroke order',
            ],
          },
          {
            day: 20,
            tasks: [
              'Speaking drill: พูดคนเดียว 3 นาที (แนะนำตัว)',
              'Anki: 7 คำใหม่',
              'อัดเสียงตัวเองแล้วฟังซ้ำ',
            ],
          },
          {
            day: 21,
            tasks: [
              'ทบทวน Week 3',
              'ทำ HSK 1 vocabulary test ออนไลน์',
              'Anki: Review all cards due',
            ],
          },
        ],
      },
      {
        week: 4,
        label: 'Week 4',
        focus: 'HSK 1 Consolidation',
        days: [
          {
            day: 22,
            tasks: [
              'ทบทวน Grammar HSK 1 ทั้งหมด',
              'Anki: Review + 7 คำใหม่',
              'เขียนสรุป Grammar ในสมุด',
            ],
          },
          {
            day: 23,
            tasks: [
              'Reading: อ่านบทสั้น HSK 1 level',
              'Anki: 7 คำใหม่',
              'จดคำศัพท์ที่ยังไม่รู้จาก reading',
            ],
          },
          {
            day: 24,
            tasks: [
              'Listening: ฟัง HSK 1 mock listening',
              'Anki: 7 คำใหม่',
              'ทำ comprehension questions',
            ],
          },
          {
            day: 25,
            tasks: [
              'Writing practice: เขียน paragraph สั้น (วันนี้ฉันทำอะไร)',
              'Anki: 7 คำใหม่',
              'ตรวจ Grammar ตัวเอง',
            ],
          },
          {
            day: 26,
            tasks: [
              'ทำ HSK 1 Mock Exam (Full)',
              'บันทึกคะแนนและ error',
              'วิเคราะห์จุดอ่อน',
            ],
          },
          {
            day: 27,
            tasks: [
              'แก้จุดอ่อนจาก Mock Exam',
              'Anki: Review errors',
              'ทบทวนศัพท์ที่ทำผิด',
            ],
          },
          {
            day: 28,
            tasks: [
              'สรุปเดือน 1 ทั้งหมด',
              'เขียน reflection: สิ่งที่ทำได้ดีและจุดพัฒนา',
              'วางแผนเดือน 2',
            ],
          },
        ],
      },
    ],
  },
  {
    month: 2,
    label: 'เดือน 2',
    hsk: 'HSK 2',
    theme: 'Survival Plus — Daily Life',
    color: '#2563eb',
    bg: '#eff6ff',
    weeks: [
      {
        week: 5,
        label: 'Week 5',
        focus: 'Aspect Markers & Complements',
        days: [
          {
            day: 29,
            tasks: [
              'Grammar: 了 (le) สำหรับ completed action',
              'Anki: 7 คำใหม่ (HSK 2)',
              'เขียน 5 ประโยคเหตุการณ์ที่เสร็จแล้ว',
            ],
          },
          {
            day: 30,
            tasks: [
              'Grammar: 在/正在 (progressive aspect)',
              'Anki: 7 คำใหม่',
              'บรรยายสิ่งที่กำลังทำอยู่ตอนนี้',
            ],
          },
          {
            day: 31,
            tasks: [
              'Grammar: Verb complements 得 (de)',
              'Anki: 7 คำใหม่',
              'ฝึก: 说得很好, 写得很慢',
            ],
          },
          {
            day: 32,
            tasks: [
              'Grammar: Directional complements 来/去',
              'Anki: 7 คำใหม่',
              'เขียนประโยคบอกทิศทาง',
            ],
          },
          {
            day: 33,
            tasks: [
              'Grammar: Comparison A 比 B + adj',
              'Anki: 7 คำใหม่',
              'เปรียบเทียบสิ่งของรอบตัว 5 ประโยค',
            ],
          },
          {
            day: 34,
            tasks: [
              'Listening: HSK 2 level audio (15 min)',
              'Anki: 7 คำใหม่',
              'Shadow ประโยคที่ฟังได้',
            ],
          },
          {
            day: 35,
            tasks: [
              'ทบทวน Week 5',
              'Anki: Review all cards due',
              'จดบันทึก Grammar สรุปสัปดาห์',
            ],
          },
        ],
      },
      {
        week: 6,
        label: 'Week 6',
        focus: 'Modal Verbs & Duration',
        days: [
          {
            day: 36,
            tasks: [
              'Grammar: 能 (néng) vs 可以 (kěyǐ)',
              'Anki: 7 คำใหม่',
              'เขียน 5 ประโยคขอและให้อนุญาต',
            ],
          },
          {
            day: 37,
            tasks: [
              'Grammar: 想 (xiǎng) / 要 (yào) ความต้องการ',
              'Anki: 7 คำใหม่',
              'บทสนทนา: วางแผนทำอะไรสุดสัปดาห์',
            ],
          },
          {
            day: 38,
            tasks: [
              'Grammar: Duration expressions 了+time+了',
              'Anki: 7 คำใหม่',
              'บอกว่าทำสิ่งต่างๆ นานแค่ไหน',
            ],
          },
          {
            day: 39,
            tasks: [
              'Reading: บทความสั้น HSK 2 level',
              'Anki: 7 คำใหม่',
              'ตอบคำถาม comprehension',
            ],
          },
          {
            day: 40,
            tasks: [
              'Vocabulary: HSK 2 thematic sets (travel, weather)',
              'Anki: 7 คำใหม่',
              'วาด mind map ศัพท์ตามหมวด',
            ],
          },
          {
            day: 41,
            tasks: [
              'Speaking: พูดคนเดียว 3 นาที (วันหยุดที่ผ่านมา)',
              'Anki: 7 คำใหม่',
              'ฝึกใช้ 了 ในการเล่าเรื่อง',
            ],
          },
          {
            day: 42,
            tasks: [
              'ทบทวน Week 6',
              'Mini mock (section เดียว)',
              'Anki: Review all cards due',
            ],
          },
        ],
      },
      {
        week: 7,
        label: 'Week 7',
        focus: 'Intermediate Listening & Reading',
        days: [
          {
            day: 43,
            tasks: [
              'Listening: Mandarin Corner EP.1 (HSK 2)',
              'Anki: 7 คำใหม่',
              'จด keywords ที่ได้ยิน',
            ],
          },
          {
            day: 44,
            tasks: [
              'Grammar: 还是 (háishi) either/or questions',
              'Anki: 7 คำใหม่',
              'เขียนประโยคเลือก A หรือ B',
            ],
          },
          {
            day: 45,
            tasks: [
              'Reading: อ่าน short story HSK 2',
              'Anki: 7 คำใหม่',
              'สรุปเรื่องเป็นภาษาจีน 2-3 ประโยค',
            ],
          },
          {
            day: 46,
            tasks: [
              'Grammar: ทบทวน 比 + result/degree complements',
              'Anki: 7 คำใหม่',
              'เขียน paragraph เปรียบเทียบ',
            ],
          },
          {
            day: 47,
            tasks: [
              'Writing: จดหมายสั้น (บอกเล่าวันธรรมดา 80 คำ)',
              'Anki: 7 คำใหม่',
              'ตรวจ + แก้ไข Grammar',
            ],
          },
          {
            day: 48,
            tasks: [
              'Listening: HSK 2 mock listening section',
              'Anki: 7 คำใหม่',
              'วิเคราะห์ข้อที่ตอบผิด',
            ],
          },
          {
            day: 49,
            tasks: [
              'ทบทวน Week 7',
              'Anki: Review all cards due',
              'สรุป Grammar ที่ยังสับสน',
            ],
          },
        ],
      },
      {
        week: 8,
        label: 'Week 8',
        focus: 'HSK 2 Mock & Review',
        days: [
          {
            day: 50,
            tasks: [
              'ทบทวน HSK 2 vocabulary ทั้งหมด (~300 คำ)',
              'Anki: Intensive review',
              'ทดสอบตัวเอง: คำไหนยังสะกดไม่ได้',
            ],
          },
          {
            day: 51,
            tasks: [
              'Reading: 2 passages HSK 2 level',
              'Anki: 7 คำใหม่',
              'จับเวลาอ่าน: ฝึกความเร็ว',
            ],
          },
          {
            day: 52,
            tasks: [
              'Listening: 20 min HSK 2 audio',
              'Anki: 7 คำใหม่',
              'Shadow ทั้งบทสนทนา',
            ],
          },
          {
            day: 53,
            tasks: [
              'Grammar consolidation: ทบทวน 了 + 在 + 得 + 比 + 还是',
              'เขียนประโยคตัวอย่างของแต่ละ Grammar point',
              'Anki: Review',
            ],
          },
          {
            day: 54,
            tasks: [
              'ทำ HSK 2 Mock Exam เต็มฉบับ (จับเวลา)',
              'บันทึกคะแนน',
              'วิเคราะห์ error แต่ละ section',
            ],
          },
          {
            day: 55,
            tasks: [
              'แก้จุดอ่อนจาก Mock Exam Day 54',
              'Anki: เพิ่มคำผิดลง deck',
              'ทบทวน Grammar ที่ error บ่อย',
            ],
          },
          {
            day: 56,
            tasks: [
              'สรุปเดือน 2',
              'วัดความก้าวหน้า: เปรียบเทียบกับเดือน 1',
              'วางแผนเดือน 3 (HSK 3 begins!)',
            ],
          },
        ],
      },
    ],
  },
  {
    month: 3,
    label: 'เดือน 3',
    hsk: 'HSK 3',
    theme: 'Intermediate Bridge — Part 1',
    color: '#7c3aed',
    bg: '#f5f3ff',
    weeks: [
      {
        week: 9,
        label: 'Week 9',
        focus: '把 & 被 Constructions',
        days: [
          {
            day: 57,
            tasks: [
              'Grammar: 把 (bǎ) disposal construction',
              'Anki: 7 คำใหม่ (HSK 3)',
              'เขียน 5 ประโยคด้วย 把',
            ],
          },
          {
            day: 58,
            tasks: [
              'Grammar: 被 (bèi) passive voice',
              'Anki: 7 คำใหม่',
              'เปรียบเทียบ 把 vs 被: เขียน 3 คู่ประโยค',
            ],
          },
          {
            day: 59,
            tasks: [
              'Grammar: Result complements 写完 听懂 找到',
              'Anki: 7 คำใหม่',
              'ฝึกใช้ result complements ในการเล่าเรื่อง',
            ],
          },
          {
            day: 60,
            tasks: [
              'Grammar: Potential complements 写得完/写不完',
              'Anki: 7 คำใหม่',
              'เขียนประโยค: ทำได้ vs ทำไม่ได้',
            ],
          },
          {
            day: 61,
            tasks: [
              'Reading: passage with 把/被 (identify & translate)',
              'Anki: 7 คำใหม่',
              'จด pattern ของ 把/被 ที่พบ',
            ],
          },
          {
            day: 62,
            tasks: [
              'Listening: Mandarin Corner HSK 3 EP.1',
              'Anki: 7 คำใหม่',
              'Shadow ประโยคที่มี 把/被',
            ],
          },
          {
            day: 63,
            tasks: [
              'ทบทวน Week 9 (把 被 complements)',
              'Anki: Review all cards due',
              'เขียน mini story โดยใช้ทั้งสาม structure',
            ],
          },
        ],
      },
      {
        week: 10,
        label: 'Week 10',
        focus: 'Time Clauses & Parallel Structures',
        days: [
          {
            day: 64,
            tasks: [
              'Grammar: 的时候 (time clauses)',
              'Anki: 7 คำใหม่',
              'เขียน 5 ประโยคเวลา',
            ],
          },
          {
            day: 65,
            tasks: [
              'Grammar: 以前 / 以后 before & after',
              'Anki: 7 คำใหม่',
              'เล่าเรื่อง timeline ของวันนี้',
            ],
          },
          {
            day: 66,
            tasks: [
              'Grammar: 也…也… / 又…又… parallel structures',
              'Anki: 7 คำใหม่',
              'บรรยายคนหรือสิ่งของด้วย parallel structure',
            ],
          },
          {
            day: 67,
            tasks: [
              'Vocabulary: HSK 3 emotions & feelings',
              'Anki: 7 คำใหม่',
              'เขียนบรรยายความรู้สึก 5 ประโยค',
            ],
          },
          {
            day: 68,
            tasks: [
              'Reading: อ่าน short story HSK 3 level',
              'Anki: 7 คำใหม่',
              'ตอบ comprehension questions 5 ข้อ',
            ],
          },
          {
            day: 69,
            tasks: [
              'Writing: เขียน paragraph (ประสบการณ์ที่ประทับใจ 100 คำ)',
              'Anki: 7 คำใหม่',
              'ใช้ time clauses อย่างน้อย 3 ครั้ง',
            ],
          },
          {
            day: 70,
            tasks: [
              'ทบทวน Week 10',
              'Anki: Review all cards due',
              'สรุป Grammar structures ทั้งสัปดาห์',
            ],
          },
        ],
      },
      {
        week: 11,
        label: 'Week 11',
        focus: 'Reading Speed & Vocabulary Expansion',
        days: [
          {
            day: 71,
            tasks: [
              'Speed reading drill: อ่าน 200 คำใน 3 นาที',
              'Anki: 7 คำใหม่',
              'สรุป main idea ของ passage',
            ],
          },
          {
            day: 72,
            tasks: [
              'Vocabulary: HSK 3 abstract nouns & verbs',
              'Anki: 7 คำใหม่',
              'เขียนประโยคตัวอย่างแต่ละคำ',
            ],
          },
          {
            day: 73,
            tasks: [
              'Grammar: ทบทวน 把 被 + all complements',
              'Anki: 7 คำใหม่',
              'เขียน paragraph โดยใช้ทุก structure',
            ],
          },
          {
            day: 74,
            tasks: [
              'Listening: HSK 3 mock (Part 1 เฉพาะ)',
              'Anki: 7 คำใหม่',
              'วิเคราะห์ข้อที่ผิด',
            ],
          },
          {
            day: 75,
            tasks: [
              'Reading: 2 passages HSK 3 level (จับเวลา)',
              'Anki: 7 คำใหม่',
              'บันทึกเวลาและคะแนน',
            ],
          },
          {
            day: 76,
            tasks: [
              'Speaking: พูดเล่าเรื่อง (trip หรือ experience) 5 นาที',
              'Anki: 7 คำใหม่',
              'ใช้ past/future tense และ time markers',
            ],
          },
          {
            day: 77,
            tasks: [
              'ทบทวน Week 11',
              'Anki: Review all cards due',
              'จด vocabulary ที่ยังจำไม่ได้',
            ],
          },
        ],
      },
      {
        week: 12,
        label: 'Week 12',
        focus: 'HSK 3 Mock Exam',
        days: [
          {
            day: 78,
            tasks: [
              'ทบทวน HSK 3 vocab ทั้งหมด (~450 คำ)',
              'Anki: Intensive review',
              'ทดสอบตัวเองด้วย vocab quiz',
            ],
          },
          {
            day: 79,
            tasks: [
              'Grammar mega-review: ทุก structure ตั้งแต่ HSK 1-3',
              'เขียนสรุป 1 หน้า A4',
              'Anki: Review',
            ],
          },
          {
            day: 80,
            tasks: [
              'ทำ HSK 3 Mock Exam เต็มฉบับ (จับเวลา)',
              'บันทึกคะแนนแต่ละ section',
              'ห้ามดูเฉลยจนกว่าจะทำเสร็จ',
            ],
          },
          {
            day: 81,
            tasks: [
              'วิเคราะห์ Mock Exam Day 80 ละเอียด',
              'จัด error เป็นประเภท: vocab/grammar/listening/reading',
              'เพิ่ม error words ลง Anki',
            ],
          },
          {
            day: 82,
            tasks: [
              'แก้จุดอ่อน: Grammar points ที่ error บ่อย',
              'Anki: Intensive review weak areas',
              'เขียนประโยคแก้ข้อผิด',
            ],
          },
          {
            day: 83,
            tasks: [
              'HSK 3 → HSK 4 transition: preview grammar ใหม่',
              'Anki: 7 คำใหม่ (เริ่ม HSK 4 vocab)',
              'อ่าน overview ของ HSK 4 format',
            ],
          },
          {
            day: 84,
            tasks: [
              'สรุปเดือน 3',
              '🎉 เสร็จสิ้น HSK 1-3 foundation!',
              'วางแผน: เดือน 4 เข้าสู่ HSK 4 เต็มตัว',
            ],
          },
        ],
      },
    ],
  },
  {
    month: 4,
    label: 'เดือน 4',
    hsk: 'HSK 3/4',
    theme: 'Intermediate Bridge — Part 2',
    color: '#ea580c',
    bg: '#fff7ed',
    weeks: [
      {
        week: 13,
        label: 'Week 13',
        focus: 'Purpose, Concession & Conditions',
        days: [
          {
            day: 85,
            tasks: [
              'Grammar: 为了 (wèile) expressing purpose',
              'Anki: 7 คำใหม่ (HSK 4)',
              'เขียน 5 ประโยคบอกเหตุผล/เป้าหมาย',
            ],
          },
          {
            day: 86,
            tasks: [
              'Grammar: 虽然…但是… concession',
              'Anki: 7 คำใหม่',
              'เขียน 5 ประโยค although…but…',
            ],
          },
          {
            day: 87,
            tasks: [
              'Grammar: 如果…就… conditional',
              'Anki: 7 คำใหม่',
              'เขียน 5 ประโยค if-then scenarios',
            ],
          },
          {
            day: 88,
            tasks: [
              'Grammar: Approximation 左右 大概 差不多',
              'Anki: 7 คำใหม่',
              'ฝึกบอกจำนวนโดยประมาณ',
            ],
          },
          {
            day: 89,
            tasks: [
              'Reading: passage using 虽然/如果/为了',
              'Anki: 7 คำใหม่',
              'ระบุ connective words ใน passage',
            ],
          },
          {
            day: 90,
            tasks: [
              'Listening: native speed audio 30 วินาที (shadow)',
              'Anki: 7 คำใหม่',
              'ฝึก shadowing ซ้ำ 5 รอบ',
            ],
          },
          {
            day: 91,
            tasks: [
              'ทบทวน Week 13 grammar connectives',
              'Anki: Review all cards due',
              'เขียน paragraph โดยใช้ทุก connective',
            ],
          },
        ],
      },
      {
        week: 14,
        label: 'Week 14',
        focus: 'Frequency & Topic-Comment',
        days: [
          {
            day: 92,
            tasks: [
              'Grammar: Frequency adverbs 常常/经常/有时候/偶尔',
              'Anki: 7 คำใหม่',
              'บรรยาย routine ประจำวันด้วย frequency adverbs',
            ],
          },
          {
            day: 93,
            tasks: [
              'Grammar: Rhetorical questions 难道…吗？',
              'Anki: 7 คำใหม่',
              'ฝึกพูดเชิงตั้งคำถามเน้นย้ำ',
            ],
          },
          {
            day: 94,
            tasks: [
              'Grammar: Topic-comment structure (advanced SVO)',
              'Anki: 7 คำใหม่',
              'เขียน 5 ประโยค topic-comment',
            ],
          },
          {
            day: 95,
            tasks: [
              'Reading: timed drill (300 คำ ใน 5 นาที)',
              'Anki: 7 คำใหม่',
              'ตอบ comprehension questions',
            ],
          },
          {
            day: 96,
            tasks: [
              'Listening: Mandarin Corner EP.2 HSK 3-4 level',
              'Anki: 7 คำใหม่',
              'จด 10 new expressions ที่ได้ยิน',
            ],
          },
          {
            day: 97,
            tasks: [
              'Writing: เขียน opinion paragraph 100 คำ (เรื่องที่สนใจ)',
              'Anki: 7 คำใหม่',
              'ใช้ connectives อย่างน้อย 4 ชนิด',
            ],
          },
          {
            day: 98,
            tasks: [
              'ทบทวน Week 14',
              'Anki: Review all cards due',
              'Mock section: writing (sentence ordering)',
            ],
          },
        ],
      },
      {
        week: 15,
        label: 'Week 15',
        focus: 'HSK 4 Vocabulary Sprint',
        days: [
          {
            day: 99,
            tasks: [
              'Anki: 10 คำใหม่ HSK 4 (เพิ่ม quota)',
              'Reading: passage มี vocab ยากๆ',
              'จด collocations ของ HSK 4 words',
            ],
          },
          {
            day: 100,
            tasks: [
              '🎯 Day 100! Anki: 10 คำใหม่',
              'ทบทวน 100 คำ HSK 4 ที่เรียนมา',
              'ทดสอบตัวเอง: cover คำแปลแล้วอ่านจีน',
            ],
          },
          {
            day: 101,
            tasks: [
              'Grammar: ทบทวน 为了 虽然 如果 难道 + ตัวอย่าง',
              'Anki: 10 คำใหม่',
              'เขียน mini essay 120 คำ',
            ],
          },
          {
            day: 102,
            tasks: [
              'Listening: HSK 4 format intro (ฟัง sample test)',
              'Anki: 10 คำใหม่',
              'ทำความคุ้นเคยกับ format ของ HSK 4',
            ],
          },
          {
            day: 103,
            tasks: [
              'Reading: HSK 4 sample reading section',
              'Anki: 10 คำใหม่',
              'จับเวลา + วิเคราะห์กลยุทธ์การอ่าน',
            ],
          },
          {
            day: 104,
            tasks: [
              'Speaking: impromptu talk 3 นาที (random topic)',
              'Anki: 10 คำใหม่',
              'บันทึกและฟังซ้ำ — จด errors',
            ],
          },
          {
            day: 105,
            tasks: [
              'ทบทวน Week 15',
              'Anki: Review all cards due',
              'เตรียมพร้อมสำหรับ HSK 4 full assault เดือน 5',
            ],
          },
        ],
      },
      {
        week: 16,
        label: 'Week 16',
        focus: 'Month 4 Consolidation',
        days: [
          {
            day: 106,
            tasks: [
              'ทบทวน Grammar เดือน 4 ทั้งหมด',
              'เขียนสรุป Grammar ใน mind map',
              'Anki: Intensive review',
            ],
          },
          {
            day: 107,
            tasks: [
              'Reading: 2 passages HSK 4 level (จับเวลา)',
              'Anki: 10 คำใหม่',
              'วิเคราะห์คำศัพท์ที่ไม่รู้จาก passage',
            ],
          },
          {
            day: 108,
            tasks: [
              'Listening: HSK 4 mock listening section',
              'Anki: 10 คำใหม่',
              'วิเคราะห์ error pattern',
            ],
          },
          {
            day: 109,
            tasks: [
              'Writing: เขียน HSK 4 writing section mock',
              'Anki: 10 คำใหม่',
              'ฝึก sentence ordering task',
            ],
          },
          {
            day: 110,
            tasks: [
              'ทำ HSK 4 Section Mock ครั้งแรก (Listening only)',
              'บันทึกคะแนนและ error',
              'Anki: Review all cards due',
            ],
          },
          {
            day: 111,
            tasks: [
              'แก้จุดอ่อน Listening section',
              'Anki: 10 คำใหม่',
              'ฝึง listening strategy: predict before hearing',
            ],
          },
          {
            day: 112,
            tasks: [
              'สรุปเดือน 4',
              'นับ vocab ที่รู้แล้ว: เป้าหมาย ~650 คำ ณ ตอนนี้',
              'วางแผน: เดือน 5 = HSK 4 Full Assault!',
            ],
          },
        ],
      },
    ],
  },
  {
    month: 5,
    label: 'เดือน 5',
    hsk: 'HSK 4',
    theme: 'HSK 4 Full Assault',
    color: '#dc2626',
    bg: '#fef2f2',
    weeks: [
      {
        week: 17,
        label: 'Week 17',
        focus: '是…的 & 连…都 Emphasis',
        days: [
          {
            day: 113,
            tasks: [
              'Grammar: 是…的 emphasis construction',
              'Anki: 10 คำใหม่ HSK 4',
              'เขียน 5 ประโยคเน้นย้ำด้วย 是…的',
            ],
          },
          {
            day: 114,
            tasks: [
              'Grammar: 连…都/也… (even X also)',
              'Anki: 10 คำใหม่',
              "เขียนประโยค: even the teacher doesn't know!",
            ],
          },
          {
            day: 115,
            tasks: [
              'Grammar: Causation 因为…所以… / 由于…',
              'Anki: 10 คำใหม่',
              'เขียน 5 ประโยคบอกเหตุและผล',
            ],
          },
          {
            day: 116,
            tasks: [
              'Grammar: Transition words 不过 然而 另外 况且',
              'Anki: 10 คำใหม่',
              'เขียน paragraph โดยใช้ transition words',
            ],
          },
          {
            day: 117,
            tasks: [
              'Reading: passage 300 คำ (จับเวลา 6 นาที)',
              'Anki: 10 คำใหม่',
              'ฝึก skim → topic sentence → verify strategy',
            ],
          },
          {
            day: 118,
            tasks: [
              'Listening: HSK 4 full mock (Part 1 & 2)',
              'Anki: 10 คำใหม่',
              'วิเคราะห์ error อย่างละเอียด',
            ],
          },
          {
            day: 119,
            tasks: [
              'ทบทวน Week 17',
              'Anki: Review all cards due',
              'เขียน paragraph ใช้ grammar จากสัปดาห์นี้ทั้งหมด',
            ],
          },
        ],
      },
      {
        week: 18,
        label: 'Week 18',
        focus: 'Pivotal Sentences & Complex Structures',
        days: [
          {
            day: 120,
            tasks: [
              'Grammar: Pivotal sentences 让/叫/请/使',
              'Anki: 10 คำใหม่',
              'เขียน 5 ประโยค causative verbs',
            ],
          },
          {
            day: 121,
            tasks: [
              'Grammar: Extent clauses 那么/这么 + adj',
              'Anki: 10 คำใหม่',
              'ฝึกแสดงความรู้สึกเกินจริง',
            ],
          },
          {
            day: 122,
            tasks: [
              'Vocabulary: Complex measure words & abstract nouns',
              'Anki: 10 คำใหม่',
              'เขียนประโยคตัวอย่าง',
            ],
          },
          {
            day: 123,
            tasks: [
              'Reading: 2 passages HSK 4 (จับเวลา)',
              'Anki: 10 คำใหม่',
              'เป้าหมาย: แต่ละ passage ไม่เกิน 5 นาที',
            ],
          },
          {
            day: 124,
            tasks: [
              'Writing: เขียน opinion essay 80 คำ',
              'Anki: 10 คำใหม่',
              'ใช้ 让/使 และ transition words',
            ],
          },
          {
            day: 125,
            tasks: [
              'Listening: native speed audio shadow 1 นาที',
              'Anki: 10 คำใหม่',
              'ฝึกซ้ำ 10 รอบ จนคล่อง',
            ],
          },
          {
            day: 126,
            tasks: [
              'ทบทวน Week 18',
              'ทำ HSK 4 Reading section mock',
              'Anki: Review all cards due',
            ],
          },
        ],
      },
      {
        week: 19,
        label: 'Week 19',
        focus: 'First Full HSK 4 Mock',
        days: [
          {
            day: 127,
            tasks: [
              'Vocabulary: ทบทวน HSK 4 คำยากที่สุด 100 คำ',
              'Anki: 10 คำใหม่',
              'ทดสอบตัวเอง: ไม่ดูคำแปล',
            ],
          },
          {
            day: 128,
            tasks: [
              'Grammar mega-review: ทุก HSK 4 structure',
              'เขียนสรุป cheat sheet 1 หน้า',
              'Anki: Intensive review',
            ],
          },
          {
            day: 129,
            tasks: [
              '🧪 HSK 4 FULL MOCK EXAM #1 (จับเวลา exam conditions)',
              'ห้ามหยุดพัก ห้ามดูเฉลยระหว่างทำ',
              'บันทึกคะแนน: เป้า 200+/300',
            ],
          },
          {
            day: 130,
            tasks: [
              'วิเคราะห์ Mock #1 ละเอียดมาก',
              'จัด error เป็น: vocab / grammar / listening / reading / writing',
              'วางแผนแก้จุดอ่อน 4 สัปดาห์ที่เหลือ',
            ],
          },
          {
            day: 131,
            tasks: [
              'แก้จุดอ่อน: Top 3 error categories จาก Mock #1',
              'Anki: เพิ่ม error words',
              'เขียนประโยคแก้ข้อผิด 10 ประโยค',
            ],
          },
          {
            day: 132,
            tasks: [
              'Reading strategy drill: fill-in-blank technique',
              'Anki: 10 คำใหม่',
              "ฝึก eliminate don't guess strategy",
            ],
          },
          {
            day: 133,
            tasks: [
              'ทบทวน Week 19',
              'Anki: Review all cards due',
              'จด score trend: Mock #1 → เป้า December',
            ],
          },
        ],
      },
      {
        week: 20,
        label: 'Week 20',
        focus: 'Error Analysis & Weak Spot Repair',
        days: [
          {
            day: 134,
            tasks: [
              'Deep dive: Grammar errors จาก Mock #1',
              'Anki: 10 คำใหม่',
              'เขียนประโยคซ้ำโครงสร้างที่ผิด',
            ],
          },
          {
            day: 135,
            tasks: [
              'Deep dive: Vocabulary gaps จาก Mock #1',
              'Anki: เพิ่ม 15 คำ (catch-up)',
              'ทดสอบตัวเองด้วย flashcard quiz',
            ],
          },
          {
            day: 136,
            tasks: [
              'Listening weak spots: ฟังซ้ำ sections ที่ผิด',
              'Anki: 10 คำใหม่',
              'Shadow ประโยคที่ได้ยินไม่ชัด',
            ],
          },
          {
            day: 137,
            tasks: [
              'Reading weak spots: passage types ที่ทำผิดบ่อย',
              'Anki: 10 คำใหม่',
              'ฝึก scanning strategy',
            ],
          },
          {
            day: 138,
            tasks: [
              'Writing: เขียน 2 passages (sentence ordering + essay)',
              'Anki: 10 คำใหม่',
              'ฝึก writing section ให้เสร็จใน 15 นาที',
            ],
          },
          {
            day: 139,
            tasks: [
              'ทำ HSK 4 Section Mock (Listening + Reading)',
              'บันทึกคะแนน เปรียบเทียบกับ Mock #1',
              'Anki: Review all cards due',
            ],
          },
          {
            day: 140,
            tasks: [
              'สรุปเดือน 5',
              'นับ vocab ที่รู้แล้ว: เป้าหมาย ~900+ คำ',
              'วางแผน: เดือน 6 = EXAM SPRINT!',
            ],
          },
        ],
      },
    ],
  },
  {
    month: 6,
    label: 'เดือน 6',
    hsk: 'HSK 4',
    theme: 'Exam Sprint — Consolidate & Conquer',
    color: '#991b1b',
    bg: '#fff1f2',
    weeks: [
      {
        week: 21,
        label: 'Week 21',
        focus: 'Full Review & Mock #2',
        days: [
          {
            day: 141,
            tasks: [
              'ทบทวน vocabulary ทั้งหมด 1,200 คำ (เน้นจุดอ่อน)',
              'Anki: Intensive review all decks',
              'ทดสอบตัวเอง: ไม่ดูคำแปล',
            ],
          },
          {
            day: 142,
            tasks: [
              'Grammar: 把 被 + complements ใน complex sentences',
              'Anki: 10 คำใหม่ (คำท้าทาย)',
              'เขียน paragraph ยาวๆ ใช้ทุก structure',
            ],
          },
          {
            day: 143,
            tasks: [
              'Sentence ordering strategy: วิเคราะห์ pattern',
              'Anki: 10 คำใหม่',
              'ฝึก 10 sentence ordering questions',
            ],
          },
          {
            day: 144,
            tasks: [
              'Reading: 3 passages timed (เป้า: 12 นาที ทั้งหมด)',
              'Anki: 10 คำใหม่',
              'ฝึก skim → answer → verify',
            ],
          },
          {
            day: 145,
            tasks: [
              'Listening: predict before you hear strategy',
              'Anki: 10 คำใหม่',
              'ฝึกอ่านโจทย์ก่อนเสียง 5 วิ',
            ],
          },
          {
            day: 146,
            tasks: [
              'Writing: essay 80 คำ (under 12 นาที)',
              'Anki: Review all due',
              'ตรวจ: ใช้ connectives ครบ? Grammar ถูก?',
            ],
          },
          {
            day: 147,
            tasks: [
              '🧪 HSK 4 FULL MOCK EXAM #2 (exam conditions)',
              'เป้า: 220+/300',
              'บันทึกคะแนน — compare vs Mock #1',
            ],
          },
        ],
      },
      {
        week: 22,
        label: 'Week 22',
        focus: 'Mock Analysis & Final Push',
        days: [
          {
            day: 148,
            tasks: [
              'วิเคราะห์ Mock #2 ละเอียด',
              'จด improvement vs Mock #1',
              'วางแผน 2 สัปดาห์สุดท้าย',
            ],
          },
          {
            day: 149,
            tasks: [
              'แก้จุดอ่อนจาก Mock #2',
              'Anki: Error words intensive',
              'เขียน 10 ประโยคแก้ข้อผิด',
            ],
          },
          {
            day: 150,
            tasks: [
              'Vocabulary: Kill remaining weak spots',
              'Anki: All decks intensive',
              'ทดสอบตัวเอง: random 50 cards quiz',
            ],
          },
          {
            day: 151,
            tasks: [
              'Grammar: ทุก HSK 4 structure final review',
              'เขียน cheat sheet ฉบับสมบูรณ์',
              'Anki: Review all due',
            ],
          },
          {
            day: 152,
            tasks: [
              'Listening: HSK 4 full listening section (timed)',
              'Anki: 5 คำใหม่ (maintenance)',
              'วิเคราะห์ pattern ของโจทย์',
            ],
          },
          {
            day: 153,
            tasks: [
              'Reading: HSK 4 full reading section (timed)',
              'Anki: 5 คำใหม่ (maintenance)',
              'เป้า: ทำเสร็จก่อนหมดเวลา 5 นาที',
            ],
          },
          {
            day: 154,
            tasks: [
              '🧪 HSK 4 FULL MOCK EXAM #3 (exam conditions)',
              'เป้า: 240+/300 (passing = 180)',
              'จด: ความมั่นใจเพิ่มขึ้นหรือไม่?',
            ],
          },
        ],
      },
      {
        week: 23,
        label: 'Week 23',
        focus: 'Final Consolidation',
        days: [
          {
            day: 155,
            tasks: [
              'วิเคราะห์ Mock #3',
              'ถ้าได้ 240+ → maintain mode',
              'ถ้าได้ต่ำกว่า → target weak section last time',
            ],
          },
          {
            day: 156,
            tasks: [
              'Vocabulary final sweep: คำที่ยังสับสน',
              'Anki: Intensive targeted review',
              'ทดสอบตัวเอง: 30 คำยาก',
            ],
          },
          {
            day: 157,
            tasks: [
              'Grammar: ทบทวน 是…的 / 连…都 / 让 (exam favorites)',
              'เขียน 3 ประโยคต่อ structure',
              'Anki: Review all due',
            ],
          },
          {
            day: 158,
            tasks: [
              'Listening strategy: practice predict + note keywords',
              'Anki: 5 คำ maintenance',
              'ฝึก 15 นาที',
            ],
          },
          {
            day: 159,
            tasks: [
              'Reading strategy: skim + targeted reading',
              'Anki: 5 คำ maintenance',
              'ทำ 2 passages timed',
            ],
          },
          {
            day: 160,
            tasks: [
              'Writing: sentence ordering + mini essay (timed)',
              'ตรวจ Grammar + connectives',
              'Anki: Review all due',
            ],
          },
          {
            day: 161,
            tasks: [
              '🧪 HSK 4 FULL MOCK EXAM #4 (Final practice)',
              'สภาพ exam จริง: ปิด apps ทั้งหมด นาฬิกา',
              'บันทึกคะแนนและความรู้สึก',
            ],
          },
        ],
      },
      {
        week: 24,
        label: 'Week 24',
        focus: 'Final Week — Trust the Process',
        days: [
          {
            day: 162,
            tasks: [
              'วิเคราะห์ Mock #4 สุดท้าย',
              'ถ้าได้ 240+ → perfect! เตรียมตัวสบายๆ',
              'Anki: Light review only',
            ],
          },
          {
            day: 163,
            tasks: [
              'Light vocabulary review: เฉพาะคำที่ไม่แน่ใจ',
              'ไม่เรียนสิ่งใหม่!',
              'Anki: Due cards only (ไม่เพิ่มใหม่)',
            ],
          },
          {
            day: 164,
            tasks: [
              'ทบทวน exam format & timing strategy',
              'Grammar: อ่านสรุปที่เขียนไว้ (ห้ามเรียนใหม่)',
              'พักผ่อนให้เพียงพอ',
            ],
          },
          {
            day: 165,
            tasks: [
              'เตรียมของสำหรับสอบ: บัตรประชาชน ดินสอ นาฬิกา',
              'Anki: Light review 15 นาที',
              'นอนหลับ 8 ชั่วโมง — CRITICAL!',
            ],
          },
          {
            day: 166,
            tasks: [
              '🌅 วันก่อนสอบ: Rest day!',
              'อ่าน cheat sheet เบาๆ 30 นาที',
              'ห้ามทำ mock! ห้ามเรียนสิ่งใหม่! แค่ผ่อนคลาย',
            ],
          },
          {
            day: 167,
            tasks: [
              '🎓 วันสอบ HSK 4!',
              'ตื่นเช้า → อาหารเช้าดีๆ → ไปถึงห้องสอบก่อนเวลา 30 นาที',
              "You've prepared for 6 months — TRUST YOURSELF! 加油！",
            ],
          },
          {
            day: 168,
            tasks: [
              '🎉 วันหลังสอบ — CELEBRATE!',
              'ไม่ว่าผลจะออกมาอย่างไร คุณทำสิ่งที่ยิ่งใหญ่มาก',
              'วางแผน: จะเรียนภาษาจีนต่อ หรือไปสอบ HSK 5?',
            ],
          },
        ],
      },
    ],
  },
];

// ─── STORAGE HELPERS ─────────────────────────────────────────────────────────

const STORAGE_KEY = 'hsk4_tracker_v2';

async function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { checks: {}, notes: {} };
  } catch {
    return { checks: {}, notes: {} };
  }
}

async function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silent fail
  }
}

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const TOTAL_TASKS = ROADMAP.reduce(
  (m, mo) =>
    m +
    mo.weeks.reduce(
      (w, wk) => w + wk.days.reduce((d, day) => d + day.tasks.length, 0),
      0
    ),
  0
);

const TOTAL_DAYS = 168;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 12,
        padding: '14px 18px',
        border: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: color + '18',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon size={20} color={color} />
      </div>
      <div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1,
          }}
        >
          {value}
        </div>
        <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
          {label}
        </div>
      </div>
    </div>
  );
}

function ProgressRing({ percent, size = 80, stroke = 7, color }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
      <text
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          transform: 'rotate(90deg)',
          transformOrigin: 'center',
          fontSize: 14,
          fontWeight: 700,
          fill: color,
        }}
      >
        {Math.round(percent)}%
      </text>
    </svg>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [data, setData] = useState({ checks: {}, notes: {} });
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState('dashboard'); // dashboard | month-X
  const [expandedWeeks, setExpandedWeeks] = useState({});
  const [expandedDays, setExpandedDays] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData().then((d) => {
      setData(d);
      setLoaded(true);
    });
  }, []);

  const persist = useCallback(async (newData) => {
    setSaving(true);
    await saveData(newData);
    setSaving(false);
  }, []);

  const toggleCheck = useCallback(
    (dayId, taskIdx) => {
      const key = `${dayId}_${taskIdx}`;
      setData((prev) => {
        const next = {
          ...prev,
          checks: { ...prev.checks, [key]: !prev.checks[key] },
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const updateNote = useCallback(
    (dayId, val) => {
      setData((prev) => {
        const next = { ...prev, notes: { ...prev.notes, [dayId]: val } };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const toggleWeek = (key) =>
    setExpandedWeeks((p) => ({ ...p, [key]: !p[key] }));
  const toggleDay = (key) => setExpandedDays((p) => ({ ...p, [key]: !p[key] }));

  // ── Stats computation ──
  const totalChecked = Object.values(data.checks).filter(Boolean).length;
  const overallPct = Math.round((totalChecked / TOTAL_TASKS) * 100);

  const monthStats = ROADMAP.map((mo) => {
    let total = 0,
      done = 0,
      daysDone = 0;
    mo.weeks.forEach((wk) =>
      wk.days.forEach((d) => {
        const dayDone = d.tasks.every((_, i) => data.checks[`${d.day}_${i}`]);
        if (dayDone) daysDone++;
        d.tasks.forEach((_, i) => {
          total++;
          if (data.checks[`${d.day}_${i}`]) done++;
        });
      })
    );
    return {
      total,
      done,
      daysDone,
      pct: total ? Math.round((done / total) * 100) : 0,
    };
  });

  const currentDay = ROADMAP.flatMap((mo) =>
    mo.weeks.flatMap((wk) => wk.days)
  ).find((d) => !d.tasks.every((_, i) => data.checks[`${d.day}_${i}`]));

  const currentStreak = (() => {
    let streak = 0;
    const allDays = ROADMAP.flatMap((mo) => mo.weeks.flatMap((wk) => wk.days));
    for (let i = allDays.length - 1; i >= 0; i--) {
      const d = allDays[i];
      const done = d.tasks.some((_, j) => data.checks[`${d.day}_${j}`]);
      if (done) streak++;
      else if (streak > 0) break;
    }
    return streak;
  })();

  if (!loaded)
    return (
      <div
        style={{
          minHeight: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#6b7280',
        }}
      >
        กำลังโหลดข้อมูล…
      </div>
    );

  const activeMonth = view.startsWith('month-')
    ? ROADMAP[parseInt(view.split('-')[1]) - 1]
    : null;

  return (
    <div
      style={{
        fontFamily: "'Inter', system-ui, sans-serif",
        background: '#f9fafb',
        minHeight: '100vh',
        color: '#111827',
      }}
    >
      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            background: '#111827',
            color: '#fff',
            borderRadius: 10,
            padding: '10px 18px',
            fontSize: 13,
            zIndex: 999,
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          }}
        >
          {toast}
        </div>
      )}

      {/* Header */}
      <div
        style={{
          background: '#fff',
          borderBottom: '1px solid #e5e7eb',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 16 }}>汉</span>
          </div>
          <div>
            <div
              style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.3px' }}
            >
              HSK 4 Tracker
            </div>
            <div style={{ fontSize: 11, color: '#6b7280' }}>
              {saving
                ? '💾 กำลังบันทึก…'
                : `✅ บันทึกแล้ว · ${overallPct}% สำเร็จ`}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setView('dashboard')}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: '1px solid #e5e7eb',
              background: view === 'dashboard' ? '#111827' : '#fff',
              color: view === 'dashboard' ? '#fff' : '#374151',
              fontSize: 13,
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Dashboard
          </button>
          {ROADMAP.map((mo) => (
            <button
              key={mo.month}
              onClick={() => setView(`month-${mo.month}`)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: `1px solid ${
                  view === `month-${mo.month}` ? mo.color : '#e5e7eb'
                }`,
                background: view === `month-${mo.month}` ? mo.color : '#fff',
                color: view === `month-${mo.month}` ? '#fff' : '#374151',
                fontSize: 12,
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              M{mo.month}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{ maxWidth: 900, margin: '0 auto', padding: '24px 20px 60px' }}
      >
        {/* ── DASHBOARD VIEW ── */}
        {view === 'dashboard' && (
          <>
            {/* Hero Progress */}
            <div
              style={{
                background: 'linear-gradient(135deg, #111827 0%, #1e3a5f 100%)',
                borderRadius: 16,
                padding: '28px 32px',
                marginBottom: 24,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: 32,
              }}
            >
              <ProgressRing
                percent={overallPct}
                size={100}
                stroke={9}
                color="#f59e0b"
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    color: '#9ca3af',
                    marginBottom: 6,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  Overall Progress
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
                  {overallPct}% สำเร็จแล้ว
                </div>
                <div
                  style={{ fontSize: 14, color: '#9ca3af', marginBottom: 12 }}
                >
                  {totalChecked.toLocaleString()} /{' '}
                  {TOTAL_TASKS.toLocaleString()} tasks ·{' '}
                  {currentDay
                    ? `วันถัดไป: Day ${currentDay.day}`
                    : '🎉 ทำเสร็จทั้งหมดแล้ว!'}
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: 100,
                    height: 8,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${overallPct}%`,
                      background: 'linear-gradient(90deg,#f59e0b,#ef4444)',
                      borderRadius: 100,
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 36 }}>🔥</div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>
                  {currentStreak}
                </div>
                <div style={{ fontSize: 11, color: '#9ca3af' }}>วัน streak</div>
              </div>
            </div>

            {/* Stat cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 12,
                marginBottom: 24,
              }}
            >
              <StatCard
                icon={Target}
                value={`${totalChecked}`}
                label="Tasks เสร็จแล้ว"
                color="#16a34a"
              />
              <StatCard
                icon={Calendar}
                value={`${
                  ROADMAP.flatMap((mo) =>
                    mo.weeks.flatMap((wk) => wk.days)
                  ).filter((d) =>
                    d.tasks.some((_, i) => data.checks[`${d.day}_${i}`])
                  ).length
                }`}
                label="วันที่มีกิจกรรม"
                color="#2563eb"
              />
              <StatCard
                icon={Flame}
                value={`${currentStreak}`}
                label="Streak ปัจจุบัน"
                color="#dc2626"
              />
              <StatCard
                icon={Trophy}
                value={`${overallPct}%`}
                label="ความคืบหน้าทั้งหมด"
                color="#f59e0b"
              />
            </div>

            {/* Monthly breakdown */}
            <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700 }}>
              ความคืบหน้าแต่ละเดือน
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                marginBottom: 28,
              }}
            >
              {ROADMAP.map((mo, i) => {
                const st = monthStats[i];
                return (
                  <button
                    key={mo.month}
                    onClick={() => setView(`month-${mo.month}`)}
                    style={{
                      background: '#fff',
                      border: `1px solid ${
                        st.pct > 0 ? mo.color + '40' : '#e5e7eb'
                      }`,
                      borderRadius: 12,
                      padding: '16px 18px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.2s',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: 10,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 11,
                            color: mo.color,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: 0.5,
                          }}
                        >
                          {mo.hsk}
                        </div>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: '#111827',
                            marginTop: 2,
                          }}
                        >
                          {mo.label}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: '#6b7280',
                            marginTop: 1,
                          }}
                        >
                          {mo.theme}
                        </div>
                      </div>
                      <ProgressRing
                        percent={st.pct}
                        size={52}
                        stroke={5}
                        color={mo.color}
                      />
                    </div>
                    <div
                      style={{
                        background: '#f3f4f6',
                        borderRadius: 100,
                        height: 4,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${st.pct}%`,
                          background: mo.color,
                          borderRadius: 100,
                          transition: 'width 0.4s ease',
                        }}
                      />
                    </div>
                    <div
                      style={{ fontSize: 11, color: '#9ca3af', marginTop: 6 }}
                    >
                      {st.done}/{st.total} tasks · {st.daysDone}/28 วัน
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Next up */}
            {currentDay &&
              (() => {
                const mo = ROADMAP.find((m) =>
                  m.weeks.some((w) =>
                    w.days.some((d) => d.day === currentDay.day)
                  )
                );
                const wk = mo?.weeks.find((w) =>
                  w.days.some((d) => d.day === currentDay.day)
                );
                return (
                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        marginBottom: 10,
                      }}
                    >
                      📌 วันถัดไปที่ต้องทำ
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: 12,
                        padding: '18px 20px',
                        borderLeft: `4px solid ${mo?.color}`,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 12,
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: 12,
                              fontWeight: 700,
                              color: mo?.color,
                              textTransform: 'uppercase',
                            }}
                          >
                            {mo?.label} · {wk?.label} · Day {currentDay.day}
                          </span>
                          <div
                            style={{
                              fontSize: 15,
                              fontWeight: 600,
                              marginTop: 2,
                            }}
                          >
                            {wk?.focus}
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setView(`month-${mo.month}`);
                            setTimeout(
                              () =>
                                setExpandedWeeks((p) => ({
                                  ...p,
                                  [`${mo.month}-${wk.week}`]: true,
                                })),
                              50
                            );
                          }}
                          style={{
                            padding: '7px 14px',
                            borderRadius: 8,
                            background: mo?.color,
                            color: '#fff',
                            border: 'none',
                            fontSize: 12,
                            cursor: 'pointer',
                            fontWeight: 600,
                          }}
                        >
                          ไปที่วันนี้ →
                        </button>
                      </div>
                      {currentDay.tasks.map((task, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '5px 0',
                            borderBottom:
                              i < currentDay.tasks.length - 1
                                ? '1px solid #f3f4f6'
                                : 'none',
                          }}
                        >
                          {data.checks[`${currentDay.day}_${i}`] ? (
                            <CheckCircle2 size={16} color={mo?.color} />
                          ) : (
                            <Circle size={16} color="#d1d5db" />
                          )}
                          <span
                            style={{
                              fontSize: 13,
                              color: data.checks[`${currentDay.day}_${i}`]
                                ? '#9ca3af'
                                : '#374151',
                              textDecoration: data.checks[
                                `${currentDay.day}_${i}`
                              ]
                                ? 'line-through'
                                : 'none',
                            }}
                          >
                            {task}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
          </>
        )}

        {/* ── MONTH VIEW ── */}
        {activeMonth && (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <button
                onClick={() => setView('dashboard')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 8,
                  border: '1px solid #e5e7eb',
                  background: '#fff',
                  color: '#374151',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                ← กลับ
              </button>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: activeMonth.color,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  {activeMonth.hsk}
                </div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>
                  {activeMonth.label}: {activeMonth.theme}
                </div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <ProgressRing
                  percent={monthStats[activeMonth.month - 1].pct}
                  size={64}
                  stroke={6}
                  color={activeMonth.color}
                />
              </div>
            </div>

            {/* Month progress bar */}
            <div
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: '16px 20px',
                marginBottom: 20,
                border: '1px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                  fontSize: 13,
                  color: '#6b7280',
                }}
              >
                <span>ความคืบหน้าเดือนนี้</span>
                <span style={{ fontWeight: 700, color: activeMonth.color }}>
                  {monthStats[activeMonth.month - 1].done}/
                  {monthStats[activeMonth.month - 1].total} tasks
                </span>
              </div>
              <div
                style={{
                  background: '#f3f4f6',
                  borderRadius: 100,
                  height: 10,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${monthStats[activeMonth.month - 1].pct}%`,
                    background: activeMonth.color,
                    borderRadius: 100,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>

            {/* Weeks */}
            {activeMonth.weeks.map((wk) => {
              const wkKey = `${activeMonth.month}-${wk.week}`;
              const wkDone = wk.days.reduce(
                (s, d) =>
                  s +
                  d.tasks.filter((_, i) => data.checks[`${d.day}_${i}`]).length,
                0
              );
              const wkTotal = wk.days.reduce((s, d) => s + d.tasks.length, 0);
              const wkPct = Math.round((wkDone / wkTotal) * 100);
              const isOpen = expandedWeeks[wkKey];

              return (
                <div
                  key={wk.week}
                  style={{
                    marginBottom: 14,
                    background: '#fff',
                    borderRadius: 12,
                    border: '1px solid #e5e7eb',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    onClick={() => toggleWeek(wkKey)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '14px 18px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {isOpen ? (
                      <ChevronDown size={16} color="#6b7280" />
                    ) : (
                      <ChevronRight size={16} color="#6b7280" />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {wk.label}: {wk.focus}
                      </div>
                      <div
                        style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}
                      >
                        {wkDone}/{wkTotal} tasks ·{' '}
                        {
                          wk.days.filter((d) =>
                            d.tasks.every(
                              (_, i) => data.checks[`${d.day}_${i}`]
                            )
                          ).length
                        }
                        /7 วันเสร็จ
                      </div>
                    </div>
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                    >
                      <div
                        style={{
                          width: 80,
                          background: '#f3f4f6',
                          borderRadius: 100,
                          height: 6,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${wkPct}%`,
                            background: activeMonth.color,
                            borderRadius: 100,
                            transition: 'width 0.3s',
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: activeMonth.color,
                          minWidth: 32,
                        }}
                      >
                        {wkPct}%
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        borderTop: '1px solid #f3f4f6',
                        padding: '8px 16px 12px',
                      }}
                    >
                      {wk.days.map((d) => {
                        const dayKey = `day-${d.day}`;
                        const isDayOpen = expandedDays[dayKey];
                        const dayDone = d.tasks.filter(
                          (_, i) => data.checks[`${d.day}_${i}`]
                        ).length;
                        const dayComplete = dayDone === d.tasks.length;

                        return (
                          <div
                            key={d.day}
                            style={{
                              marginBottom: 8,
                              border: `1px solid ${
                                dayComplete
                                  ? activeMonth.color + '40'
                                  : '#f3f4f6'
                              }`,
                              borderRadius: 10,
                              overflow: 'hidden',
                              background: dayComplete
                                ? activeMonth.color + '06'
                                : '#fafafa',
                            }}
                          >
                            <button
                              onClick={() => toggleDay(dayKey)}
                              style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                                padding: '10px 14px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                textAlign: 'left',
                              }}
                            >
                              {isDayOpen ? (
                                <ChevronDown size={14} color="#9ca3af" />
                              ) : (
                                <ChevronRight size={14} color="#9ca3af" />
                              )}
                              <div
                                style={{
                                  width: 28,
                                  height: 28,
                                  borderRadius: 8,
                                  background: dayComplete
                                    ? activeMonth.color
                                    : '#e5e7eb',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {dayComplete ? (
                                  <CheckCircle2 size={16} color="#fff" />
                                ) : (
                                  <span
                                    style={{
                                      fontSize: 11,
                                      fontWeight: 700,
                                      color: '#6b7280',
                                    }}
                                  >
                                    {d.day}
                                  </span>
                                )}
                              </div>
                              <div style={{ flex: 1 }}>
                                <span
                                  style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: dayComplete
                                      ? activeMonth.color
                                      : '#374151',
                                  }}
                                >
                                  Day {d.day}
                                </span>
                                <span
                                  style={{
                                    fontSize: 12,
                                    color: '#9ca3af',
                                    marginLeft: 8,
                                  }}
                                >
                                  {dayDone}/{d.tasks.length} tasks
                                </span>
                              </div>
                              {dayComplete && (
                                <span
                                  style={{
                                    fontSize: 11,
                                    color: activeMonth.color,
                                    fontWeight: 700,
                                  }}
                                >
                                  ✓ เสร็จแล้ว
                                </span>
                              )}
                            </button>

                            {isDayOpen && (
                              <div style={{ padding: '4px 14px 14px' }}>
                                {d.tasks.map((task, i) => {
                                  const checked =
                                    !!data.checks[`${d.day}_${i}`];
                                  return (
                                    <label
                                      key={i}
                                      style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 10,
                                        padding: '7px 0',
                                        cursor: 'pointer',
                                        borderBottom:
                                          i < d.tasks.length - 1
                                            ? '1px solid #f3f4f6'
                                            : 'none',
                                      }}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleCheck(d.day, i)}
                                        style={{ display: 'none' }}
                                      />
                                      <div
                                        style={{ marginTop: 1, flexShrink: 0 }}
                                      >
                                        {checked ? (
                                          <CheckCircle2
                                            size={18}
                                            color={activeMonth.color}
                                          />
                                        ) : (
                                          <Circle size={18} color="#d1d5db" />
                                        )}
                                      </div>
                                      <span
                                        style={{
                                          fontSize: 13,
                                          color: checked
                                            ? '#9ca3af'
                                            : '#374151',
                                          textDecoration: checked
                                            ? 'line-through'
                                            : 'none',
                                          lineHeight: 1.5,
                                        }}
                                      >
                                        {task}
                                      </span>
                                    </label>
                                  );
                                })}

                                {/* Daily Note */}
                                <div
                                  style={{
                                    marginTop: 12,
                                    borderTop: '1px solid #f3f4f6',
                                    paddingTop: 10,
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize: 11,
                                      color: '#9ca3af',
                                      fontWeight: 600,
                                      marginBottom: 6,
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 4,
                                    }}
                                  >
                                    <BookOpen size={12} />
                                    บันทึกประจำวัน (Daily Note)
                                  </div>
                                  <textarea
                                    value={data.notes[d.day] || ''}
                                    onChange={(e) =>
                                      updateNote(d.day, e.target.value)
                                    }
                                    placeholder="วันนี้เรียนอะไรไปบ้าง? มีจุดไหนที่ต้องทบทวนเพิ่มเติม?"
                                    rows={3}
                                    style={{
                                      width: '100%',
                                      border: '1px solid #e5e7eb',
                                      borderRadius: 8,
                                      padding: '9px 12px',
                                      fontSize: 13,
                                      color: '#374151',
                                      resize: 'vertical',
                                      outline: 'none',
                                      fontFamily: 'inherit',
                                      background: '#fff',
                                      boxSizing: 'border-box',
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
