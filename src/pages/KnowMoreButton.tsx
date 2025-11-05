import React from "react";
import { Box } from "@mui/material";
import KnowMoreDetailed from "./KnowMoreDetailed";

const KnowMoreSections = () => {
  const textStyle = { fontFamily: "Garamond, serif" }; // ✅ Global text style

  const selfDiscoveryParagraphs = [
    "This self-discovery workshop is designed to help you connect with your inner self and tap into your true potential through the practice of yoga. In this workshop, we will guide you through various yoga poses and techniques that are specifically geared towards self-discovery and self-awareness.",
    "Through the practice of yoga, you will learn how to quiet the mind, connect with your breath, and tap into your inner wisdom. We will also explore various techniques for self-reflection and introspection, including journaling exercises and group discussions.",
    "This workshop is open to all levels of yoga experience, and is designed to be a safe and supportive space for personal growth and exploration. Whether you are just starting your yoga journey or are a seasoned practitioner, this workshop is a great opportunity to deepen your practice and connect with like-minded individuals.",
  ];

  const thinkingSkillParagraphs = [
    "In today’s fast-paced and ever-changing world, the ability to think critically and creatively is more valuable than ever. Bhupinder Kumar’s workshop on “Thinking as a Skill” is designed to empower individuals with the tools and techniques needed to enhance their thinking abilities and problem-solving skills.",
    "This interactive and engaging workshop explores the concept of thinking as a skill that can be developed, honed, and applied to various aspects of life, from personal decisions to professional challenges.",
    "Bhupinder Kumar, a renowned expert in cognitive development and critical thinking, will guide participants through a journey of self-discovery and skill-building.",
  ];

  const fearManagementParagraphs = [
    "Fear is a natural and powerful emotion that can either paralyze or motivate us. Bhupinder Kumar’s “Fear Management” workshop offers a comprehensive exploration of fear and equips participants with practical tools and strategies to effectively manage and leverage this emotion for personal and professional growth.",
    "In this transformative workshop, Bhupinder Kumar, a seasoned expert in emotional intelligence and personal development, guides attendees through a journey of self-discovery and empowerment.",
    "Participants will gain a deeper understanding of the roots of their fears and learn how to turn fear into a source of motivation and resilience.",
  ];

  const humanPotentialParagraphs = [
    "Embark on a transformative journey toward unlocking your full potential with our latest video, “Unleashing Human Potential: Insights with Bhupinder Kumar.” Join us for a thought-provoking discussion led by Bhupinder Kumar, a seasoned guide in the realm of personal development, as he shares invaluable insights on tapping into your unique strengths and realizing your capabilities.",
    "In this enlightening conversation, Bhupinder Kumar delves into the intersection of science, spirituality, and practical wisdom to inspire and guide you on your journey to unleashing your true potential.",
    "Discover actionable steps, mindset shifts, and transformative practices that can propel you toward a future filled with limitless possibilities.",
  ];

  const whoAmIParagraphs = [
    "Join Bhupinder Kumar in this enlightening session, “Who Am I” Spiritual Workshop – Westbury, New York, where participants are guided on a profound journey of self-inquiry and realization.",
    "This workshop delves deep into the timeless question, 'Who am I?', encouraging individuals to explore their true identity beyond labels, roles, and external definitions.",
    "Through guided reflection, meditation, and spiritual discussion, attendees experience a powerful reconnection with their inner being — leading to greater peace, clarity, and awareness.",
  ];

  return (
    <Box sx={{ fontFamily: "Garamond, serif" }}>
      {/* ✅ Section 1 - Self Discovery Workshop */}
      <Box sx={textStyle}>
        <KnowMoreDetailed
          videoId="6z_VxZLesZo"
          title="Self Discovery Workshop"
          paragraphs={selfDiscoveryParagraphs}
        />
      </Box>

      {/* ✅ Section 2 - Thinking as a Skill */}
      <Box sx={textStyle}>
        <KnowMoreDetailed
          videoId="Oxr17gwB9tQ"
          title="Thinking as a Skill"
          paragraphs={thinkingSkillParagraphs}
        />
      </Box>

      {/* ✅ Section 3 - Fear Management */}
      <Box sx={textStyle}>
        <KnowMoreDetailed
          videoId="jgHWbJNPpyQ"
          title="Fear Management"
          paragraphs={fearManagementParagraphs}
        />
      </Box>

      {/* ✅ Section 4 - Unleashing Human Potential */}
      <Box sx={textStyle}>
        <KnowMoreDetailed
          videoId="MmHM99cEgro"
          title="Unleashing Human Potential"
          paragraphs={humanPotentialParagraphs}
        />
      </Box>

      {/* ✅ Section 5 - “Who Am I” Spiritual Workshop */}
      <Box sx={textStyle}>
        <KnowMoreDetailed
          videoId="4zrVA5uRNr8"
          title="“Who Am I” Spiritual Workshop – Westbury, New York"
          paragraphs={whoAmIParagraphs}
        />
      </Box>
    </Box>
  );
};

export default KnowMoreSections;
