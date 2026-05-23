import { Swiper, SwiperSlide } from "swiper/react";
import { Section } from "../../components/Section/Section";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { teamMembers } from "./teamData";
import { Img, Title, Text, Wrapper } from "./TeamSectionStyled";

const TeamSection = () => {
  return (
    <Section text="Наша команда">
      <Swiper
        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
        navigation={true}
      >
        {teamMembers.map((member, index) => (
          <SwiperSlide key={index} style={{ height: "620px" }}>
            <Wrapper>
              <Img src={member.image} alt={member.name} />
              <Title>{member.name}</Title>
              <Text>{member.role}</Text>
            </Wrapper>
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
};

export default TeamSection;
