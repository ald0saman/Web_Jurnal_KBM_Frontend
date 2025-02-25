import "./Edit.style.css";

// React
import React, { useEffect, useState } from "react";

// React Bootstrap
import { Button, Container, Form, InputGroup, Spinner } from "react-bootstrap";

// Axios
import axios from "axios";

// React Router Dom
import { useNavigate, useParams } from "react-router-dom";

// Sweet Alert
import Swal from "sweetalert2";

const PageEditJurnal = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    
    const [accessToken, setAccessToken] = useState([]);
    const [accountData, setAccountData] = useState([]);

    const [hariTanggalValue, setHariTanggalValue] = useState("");
    const [jamPelajaranValue, setJamPelajaranValue] = useState("");
    const [kelasValue, setKelasValue] = useState("");
    const [siswaHadirValue, setSiswaHadirValue] = useState("");
    const [siswaTanpaKabarValue, setSiswaTanpaKabarValue] = useState("");
    const [siswaSakitValue, setSiswaSakitValue] = useState("");
    const [siswaIzinValue, setSiswaIzinValue] = useState("");
    const [uraianKegiatanValue, setUraianKegiatanValue] = useState("");
    const [materiValue, setMateriValue] = useState("");
    const [tujuanPembelajaranValue, setTujuanPembelajaranValue] = useState("");
    const [fotoKegiatanFile, setFotoKegiatanFile] = useState(null);
    const [fotoKegiatanPreview, setFotoKegiatanPreview] = useState(null);

    useEffect(() => {
        if (!localStorage.getItem("accessToken")) return navigate("/user/login");

        setAccessToken(localStorage.getItem("accessToken"));
        setAccountData(JSON.parse(localStorage.getItem("users")));

        axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('accessToken')}`;
        axios.defaults.headers.common['Accept'] = 'application/json';
        axios.get(`${process.env.REACT_APP_API_URL}/api/user`).then(() => {
            // setIsPageLoading(false);
        }).catch(() => {
            return navigate("/user/login");
        })
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('accessToken')}`;
        axios.defaults.headers.common['Accept'] = 'application/json';
        axios.get(`${process.env.REACT_APP_API_URL}/api/jurnal/show/${id}`).then((res) => {
            const kehadiranArray = res.data.jurnal.kehadiran.split(" ");
            // 
            setHariTanggalValue(res.data.jurnal.hari_tanggal);
            setJamPelajaranValue(res.data.jurnal.jam_pembelajaran);
            setKelasValue(res.data.jurnal.kelas);
            setSiswaHadirValue(kehadiranArray[0]);
            setSiswaTanpaKabarValue(kehadiranArray[2]);
            setSiswaSakitValue(kehadiranArray[5]);
            setSiswaIzinValue(kehadiranArray[7]);
            setUraianKegiatanValue(res.data.jurnal.uraian_kegiatan);
            setMateriValue(res.data.jurnal.materi || "");
            setTujuanPembelajaranValue(res.data.jurnal.tujuan_pembelajaran || "");
            setFotoKegiatanPreview(process.env.REACT_APP_API_URL + "/storage/activity-photos/" + res.data.jurnal.foto_kegiatan);
            // 
            setIsPageLoading(false);
        }).catch(() => {
            setHariTanggalValue("");
            setJamPelajaranValue("");
            setKelasValue("");
            setSiswaHadirValue("");
            setSiswaTanpaKabarValue("");
            setSiswaSakitValue("");
            setSiswaIzinValue("");
            setUraianKegiatanValue("");
            setMateriValue("");
            setTujuanPembelajaranValue("");
            setFotoKegiatanPreview(null);
            // 
            // setIsPageLoading(false);
        })
    }, [navigate, id]);

    const handleFotoKegiatanChange = (e) => {
        setFotoKegiatanFile(e.target.files[0]);

        const imageURL = URL.createObjectURL(e.target.files[0]);
        setFotoKegiatanPreview(imageURL);
        return 1;
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); if (isLoading) return 1;

        if (hariTanggalValue === "" || hariTanggalValue.length === 0 || hariTanggalValue === null || hariTanggalValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Hari / Tanggal is required!",
                icon: "error"
            });
        } else if (jamPelajaranValue === "" || jamPelajaranValue.length === 0 || jamPelajaranValue === null || jamPelajaranValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Jam Pelajaran is required!",
                icon: "error"
            });
        } else if (kelasValue === "" || kelasValue.length === 0 || kelasValue === null || kelasValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Kelas is required!",
                icon: "error"
            });
        } else if (siswaHadirValue === "" || siswaHadirValue.length === 0 || siswaHadirValue === null || siswaHadirValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Siswa Hadir is required!",
                icon: "error"
            });
        } else if (siswaTanpaKabarValue === "" || siswaTanpaKabarValue.length === 0 || siswaTanpaKabarValue === null || siswaTanpaKabarValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Siswa Tanpa Kabar is required!",
                icon: "error"
            });
        } else if (siswaSakitValue === "" || siswaSakitValue.length === 0 || siswaSakitValue === null || siswaSakitValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Siswa Sakit is required!",
                icon: "error"
            });
        } else if (siswaIzinValue === "" || siswaIzinValue.length === 0 || siswaIzinValue === null || siswaIzinValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Siswa Izin is required!",
                icon: "error"
            });
        } else if (uraianKegiatanValue === "" || uraianKegiatanValue.length === 0 || uraianKegiatanValue === null || uraianKegiatanValue === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Uraian Kegiatan is required!",
                icon: "error"
            });
        } /* else if (fotoKegiatanFile === "" || fotoKegiatanFile === 0 || fotoKegiatanFile === null || fotoKegiatanFile === undefined) {
            return Swal.fire({
                title: "Opss!",
                text: "Foto Kegiatan is required!",
                icon: "error"
            });
        } */ else if (fotoKegiatanFile && !fotoKegiatanFile.type.includes("image")) {
            return Swal.fire({
                title: "Opss!",
                text: "Foto Kegiatan: Only image files are allowed!",
                icon: "error"
            });
        }

        setIsLoading(true);

        const formData = new FormData();
        formData.append("nip", accountData.nip);
        formData.append("hari_tanggal", hariTanggalValue);
        formData.append("jam_pembelajaran", jamPelajaranValue);
        formData.append("kelas", kelasValue);
        formData.append("kehadiran", `${siswaHadirValue} Hadir, ${siswaTanpaKabarValue} Tanpa Kabar, ${siswaSakitValue} Sakit, ${siswaIzinValue} Izin`);
        formData.append("uraian_kegiatan", uraianKegiatanValue);
        if (materiValue) formData.append("materi", materiValue);
        if (tujuanPembelajaranValue) formData.append("tujuan_pembelajaran", tujuanPembelajaranValue);
        if (fotoKegiatanFile) formData.append("foto_kegiatan", fotoKegiatanFile);

        axios.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
        axios.defaults.headers.common["Accept"] = "application/json";
        await axios.post(`${process.env.REACT_APP_API_URL}/api/jurnal/update/${id}`, formData).then((res) => {
            setIsLoading(false);
            // 
            return Swal.fire({
                title: "Success!",
                text: "Jurnal has been updated successfully.",
                icon: "success"
            }).then(() => navigate("/jurnal/lihat"));          
        }).catch((err) => {
            setIsLoading(false);
            // 
            if (err?.response?.status === 422) {
                return Swal.fire({
                    title: "Oops!",
                    text: err.response.data.errors.nip || err.response.data.errors.hari_tanggal || err.response.data.errors.jam_pembelajaran || err.response.data.errors.kelas || err.response.data.errors.kehadiran || err.response.data.errors.uraian_kegiatan || err.response.data.errors.materi || err.response.data.errors.tujuan_pembelajaran || err.response.data.errors.foto_kegiatan,
                    icon: "error"
                });
            } else if (err?.response?.status === 404) {
                return Swal.fire({
                    title: "Oops!",
                    text: err.response.data.message,
                    icon: "error"
                });
            } else {
                return Swal.fire({
                    title: "Oops!",
                    text: "Something went wrong, please try again later.",
                    icon: "error"
                });
            }
        });
        return 1;
    }

    if (!isPageLoading) return (
        <section id="edit-jurnal" className="edit-jurnal">
            <Container>
                <h3 className="text-primary">Edit Jurnal</h3>
                <form method="POST" onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Hari / Tanggal</Form.Label>
                        <Form.Control type="date" placeholder="Hari / Tanggal" value={hariTanggalValue} onChange={(e) => setHariTanggalValue(e.target.value)} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Jam Pembelajaran</Form.Label>
                        <Form.Control type="text" placeholder="Jam Pembelajaran" value={jamPelajaranValue} onChange={(e) => setJamPelajaranValue(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Kelas</Form.Label>
                        <Form.Control type="text" placeholder="Kelas" value={kelasValue} onChange={(e) => setKelasValue(e.target.value)} />
                    </Form.Group>
                    <Form.Label>Kehadiran</Form.Label>
                    <InputGroup className="mb-3">
                        <Form.Control type="number" aria-label="Hadir" placeholder="Hadir" value={siswaHadirValue} onChange={(e) => setSiswaHadirValue(e.target.value)} />
                        <Form.Control type="number" aria-label="Tanpa Kabar" placeholder="Tanpa Kabar" value={siswaTanpaKabarValue} onChange={(e) => setSiswaTanpaKabarValue(e.target.value)} />
                        <Form.Control type="number" aria-label="Sakit" placeholder="Sakit" value={siswaSakitValue} onChange={(e) => setSiswaSakitValue(e.target.value)} />
                        <Form.Control type="number" aria-label="Izin" placeholder="Izin" value={siswaIzinValue} onChange={(e) => setSiswaIzinValue(e.target.value)}/>
                    </InputGroup>
                    <Form.Group className="mb-3">
                        <Form.Label>Uraian Kegiatan</Form.Label>
                        <Form.Control type="text" placeholder="Uraian Kegiatan" value={uraianKegiatanValue} onChange={(e) => setUraianKegiatanValue(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Materi</Form.Label>
                        <Form.Control type="text" placeholder="Materi" value={materiValue} onChange={(e) => setMateriValue(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Tujuan Pembelajaran</Form.Label>
                        <Form.Control type="text" placeholder="Tujuan Pembelajaran" value={tujuanPembelajaranValue} onChange={(e) => setTujuanPembelajaranValue(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Foto Kegiatan</Form.Label>
                        <Form.Control type="file" accept="image/*" onChange={handleFotoKegiatanChange} />
                    </Form.Group>

                    <img src={fotoKegiatanPreview} alt="" className="foto-kegiatan" />

                    <Button type="submit" disabled={isLoading}>{isLoading && <Spinner animation="border" size="sm" className="me-2" />}Edit</Button>
                </form>
            </Container>
        </section>
    )
}

export default PageEditJurnal