import { Box, Container, Heading, Text, Card, Flex, Avatar, Badge, Separator } from "@radix-ui/themes";

function Profile() {
  return (
    <Container size="3" py="6">
      <Card>
        {/* Header Section */}
        <Flex direction="column" gap="4">
          <Flex align="center" gap="4">
            <Avatar
              size="6"
              radius="full"
              fallback="TH"
              color="blue"
            />
            <Box>
              <Heading size="7">ธัญญธร วงษ์จันทร์</Heading>
              <Text size="3" color="gray">นักศึกษาคณะวิศวกรรมศาสตร์</Text>
            </Box>
          </Flex>

          <Separator size="4" />

          {/* About Me Section */}
          <Box>
            <Heading size="5" mb="3">เกี่ยวกับฉัน</Heading>
            <Text size="3">
              สวัสดีครับ ผมต้นน้ำ ธัญญธร วงษ์จันทร์ นักศึกษาวิศวกรรมคอมพิวเตอร์ที่มีความสนใจในด้านการพัฒนาเว็บและแอปพลิเคชัน
              ผมชื่นชอบการเรียนรู้เทคโนโลยีใหม่ๆ และมุ่งมั่นที่จะพัฒนาทักษะของตนเองอย่างต่อเนื่อง
            </Text>
          </Box>

          <Separator size="4" />

          {/* Education Section */}
          <Box>
            <Heading size="5" mb="3">ประวัติการศึกษา</Heading>
            <Flex direction="column" gap="2">
              <Box>
                <Heading size="4">มหาวิทยาลัยธุรกิจบัณฑิตย์</Heading>
                <Text color="gray" size="3">วิศวกรรมคอมพิวเตอร์</Text>
              </Box>
              <Text color="gray" size="2">2566 - ปัจจุบัน</Text>
            </Flex>
          </Box>

          <Separator size="4" />

          {/* Skill Section */}
          <Box>
            <Heading size="5" mb="3">ทักษะการทำงาน</Heading>
            <Flex gap="2" wrap="wrap">
              <Badge size="2" color="blue">HTML/CSS</Badge>
              <Badge size="2" color="green">JavaScript</Badge>
              <Badge size="2" color="purple">TypeScript</Badge>
              <Badge size="2" color="orange">React</Badge>
              <Badge size="2" color="red">Node.js</Badge>
              <Badge size="2" color="pink">Tailwind CSS</Badge>
              <Badge size="2" color="indigo">Radix UI</Badge>
            </Flex>
          </Box>
        </Flex>
      </Card>
    </Container>
  );
}

export default Profile;
