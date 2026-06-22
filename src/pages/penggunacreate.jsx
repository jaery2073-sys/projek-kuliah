import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TampilPesan } from "./services";

const PenggunaCreate = () => {
  const [username, setUsername]= useState("");
  const [password, setPassword]= useState("");
  const [nama, setNama] = useState("");
  const navigate = useNavigate();

  const handleTambah = async () => {
    const url = "http://localhost/api/penggunainsert.php";
    const body = {username: username, password: password, nama: nama};

    try {
      const response = await axios.post(url,body);
      console.log(response);
    }catch (error){
      console.log(error)
    }
  };
 

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        width="100dvw"
        height="100dvh"
        justifyContent="center"
        alignItems="center"
      >
        <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
          <CardHeader>
            <CardTitle>
              <Text>Form Tambah Pengguna</Text>
            </CardTitle>
          </CardHeader>
          <CardBody gapY="10px">
            <Input placeholder="Username" type="text" onChange={(e) => {setUsername(e.target.value)}} />
            <Input placeholder="Password" type="password" onChange={(e) => {setPassword(e.target.value)}} />
            <Input placeholder="Nama" type="text" onChange={(e) => {setNama(e.target.value)}} />
            <Button  onClick={()=>{handleTambah()}}  backgroundColor="teal" color="white" borderRadius="10px" 
            >
              <Text>Tambah Pengguna</Text>
            </Button>
            <Button
              as={Link}
              to="/dashboard/pengguna"
              variant="outline"
              borderRadius="10px"
            >
              <Text>Kembali</Text>
            </Button>
          </CardBody>
        </Card.Root>
      </Box>
    </>
  );
};

export default PenggunaCreate;
