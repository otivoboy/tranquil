
import {
  Clock,
  Thermometer,
  Target,
  ToyBrick,
  Sparkles,
  Users,
} from "lucide-react";

export const classDetailsData = {
  vinyasa: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "45-60 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "All levels",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "22-24°C",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Cardio, strength, focus",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Mat, blocks, straps",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "A moving meditation",
      },
    ],
    whatToExpect:
      "A rhythmic practice where movement and breath become one. Each class features creative sequencing that varies daily, linking poses (asanas) through smooth transitions. The teacher will offer multiple variations for each posture, allowing you to choose your appropriate challenge level. Classes typically include sun salutations, standing sequences, balancing poses, backbends or inversions (with options), and a final integration. Music is carefully curated to match the energy of the sequence.",
    benefits:
      "Improves circulation, builds lean muscle, increases joint mobility, reduces stress hormones, enhances mind-body connection.",
  },
  hatha: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "60 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "Beginner & All levels",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "Comfortable",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Alignment, breath, confidence",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Mat, blocks, bolster, strap",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "First-time practitioners",
      },
    ],
    whatToExpect:
      "A slower-paced class where poses are held for several breaths, allowing time to understand alignment principles. Each class breaks down fundamental postures with clear instructions and demonstrations. The teacher will explain the purpose and benefits of each pose, common misalignments to avoid, and safe transitions. Expect ample time for questions and individual adjustments. This class establishes the building blocks for all other yoga styles.",
    benefits:
      "Creates strong foundation for practice, prevents injury, improves postural awareness, reduces anxiety through mindful pacing.",
  },
  yin: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "50-75 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "All levels",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "Slightly warm (24-26°C)",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Connective tissue, joint health",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Bolsters, blankets, blocks",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "Stress reduction, recovery",
      },
    ],
    whatToExpect:
      "A deeply meditative practice where poses are held for 3-7 minutes using ample props for full support. The class focuses on the hips, pelvis, lower spine, and connective tissues. Rather than muscular engagement, you'll learn to soften and surrender into each pose. Each class includes guided meditation, breath awareness, and optional hands-on adjustments (with consent). The room is dimly lit with calming music or silence.",
    benefits:
      "Increases circulation to joints, improves flexibility, calms the nervous system, enhances mobility, reduces chronic tension patterns.",
  },
  power: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "45-60 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "Intermediate",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "Warm (26-28°C)",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Core strength, arm balances",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Mat, blocks (minimal)",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "Athletes, experienced yogis",
      },
    ],
    whatToExpect:
      "A vigorous, fast-paced practice that builds heat and strength. Classes feature creative vinyasa flows, challenging peak poses (like arm balances or inversions), and strength-building sequences. The teacher will offer progressive options to work toward advanced postures safely. Expect to sweat, challenge your limits, and build mental resilience. Music is upbeat and energizing.",
    benefits:
      "Builds functional strength, improves cardiovascular fitness, enhances body control and coordination, boosts metabolism, increases confidence.",
  },
  morning: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "30-45 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "All levels",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "Comfortable",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Gentle energizing, intention setting",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Mat, blanket (optional)",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "Early risers, pre-work energizing",
      },
    ],
    whatToExpect:
      "A gentle yet invigorating practice designed to wake up the body without depleting energy reserves. Classes include gentle stretches, spinal movements, simple sun salutations, and energizing breathwork (like kapalabhati). Each session ends with a short meditation to set intention for the day. The pace is moderate with emphasis on breath awareness rather than physical intensity.",
    benefits:
      "Improves circulation upon waking, enhances mental clarity, establishes positive morning routine, gently increases energy without caffeine dependency.",
  },
  meditation: {
    details: [
      {
        icon: <Clock className="w-5 h-5" />,
        label: "Duration",
        value: "30-45 minutes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Level",
        value: "All levels",
      },
      {
        icon: <Thermometer className="w-5 h-5" />,
        label: "Temperature",
        value: "Comfortable",
      },
      {
        icon: <Target className="w-5 h-5" />,
        label: "Focus",
        value: "Clarity, emotional regulation",
      },
      {
        icon: <ToyBrick className="w-5 h-5" />,
        label: "Props",
        value: "Cushions, blankets, chairs",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        label: "Ideal For",
        value: "Stress management, improving focus",
      },
    ],
    whatToExpect:
      "A seated practice focusing entirely on the mind and breath. Classes begin with simple stretches to prepare the body for stillness, followed by guided pranayama (breathing techniques) that may include nadi shodhana, ujjayi, or bhramari. The main meditation practice may include mindfulness, loving-kindness, body scan, or visualization techniques. Teachers provide guidance for working with distractions and deepening practice.",
    benefits:
      "Reduces stress and anxiety, improves emotional regulation, enhances focus and concentration, lowers blood pressure, improves sleep quality.",
  },
};

    