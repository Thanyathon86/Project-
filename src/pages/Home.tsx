import { Box, Container, Heading, Text, Card, Flex } from '@radix-ui/themes';

function Home() {
  return (
    <Container size="3" py="6">
      <Box>
        <Heading size="8" mb="4">
          ยินดีต้อนรับ
        </Heading>
        <Text size="5" mb="6" color="gray">
          เว็บไซต์แนะนำตัวและประวัติส่วนตัว
        </Text>
        
        {/* เริ่มต้นส่วนที่เพิ่มมาจากภาพใหม่ */}
        <Flex direction="column" gap="4">
          
          {/* ส่วนเกี่ยวกับเว็บไซต์ */}
          <Card>
            <Heading size="5" mb="2">
              เกี่ยวกับเว็บไซต์นี้
            </Heading>
            <Text>
              เว็บไซต์นี้สร้างขึ้นเพื่อแนะนำข้อมูลส่วนตัว ประวัติการศึกษา
              และความสามารถต่างๆ โดยใช้เทคโนโลยี React, React Router และ Radix UI
            </Text>
          </Card>
          
          {/* ส่วนเทคโนโลยีที่ใช้ */}
          <Card>
            <Heading size="5" mb="2">
              เทคโนโลยีที่ใช้
            </Heading>
            <Text>
              <ul>
                <li>React 19 + TypeScript<br /></li>
                <li>React Router สำหรับการจัดการหน้า<br /></li>
                <li>Radix UI สำหรับ UI Components<br /></li>
                <li>Vite สำหรับ Build Tool</li>
              </ul>
            </Text>
          </Card>

        </Flex>
        {/* สิ้นสุดส่วนที่เพิ่มมาจากภาพใหม่ */}

      </Box>
    </Container>
  )
}

export default Home;