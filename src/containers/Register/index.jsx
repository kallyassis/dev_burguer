import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router";
import * as yup from "yup";
import { toast } from "react-toastify";


import { api } from "../../services/api";
import { Container, LeftContainer, RigthContainer, Form, Title, Link, InputContainer } from "./styles";
import Logo from '../../assets/logo.svg';
import { Button } from "../../components/Button";

export function Register() {
    const navigate = useNavigate();
    const schema = yup
    .object({
        name: yup.string().required('O nome é obrigatório'),
        email: yup.string().email('Digite um e-mail válido')
        .required('O e-mail é obrigatório'),
        password: yup.string().min(6, 'A senha deve conter pelo meno 6 caracteres')
        .required('Digite uma senha válida'),
        confirmPassword: yup.string()
        .oneOf([yup.ref('password')], 'As Senhas devem ser iguais').required('Confirme sua senha.'),
    })
    .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = async (data) =>  {
        try {
            const { status  } = await 
                api.post('/users', {
                name: data.name,
                email: data.email,
                password: data.password
            },
            {
                validateStatus: () => true,
            },
        );

        if (status === 200 || status === 201) {
            setTimeout(() => {
                navigate('/login')
            }, 2000);
            toast.success('😊 Conta criada com sucesso! ')
        } else if (status === 400) {
            toast.error('Email já cadastrado! Faça o login para contunuar')
        } else {
            throw new Error("");
            
        }

        } catch (error) {
            toast.error("😒 Falha no Sistema! tente novamente")
        }
    };

    return (
        <>
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo-devburger" />
            </LeftContainer>
            <RigthContainer>
                <Title>
                    Criar Conta
                </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label>Nome:</label>
                        <input type="name" {...register("name")} />
                        {errors.name && <span style={{color: "red", fontSize: 14, lineHeight: "80%", fontWeight:600, height: 10}}>{errors.name.message}</span>}
                    </InputContainer>

                    <InputContainer>
                        <label>Email:</label>
                        <input type="email" {...register("email")} />
                        {errors.email && <span style={{color: "red", fontSize: 14, lineHeight: "80%", fontWeight:600, height: 10}}>{errors.email.message}</span>}
                    </InputContainer>

                    <InputContainer>
                        <label>Senha:</label>
                        <input type="password" {...register("password")}/>
                        {errors.password && <span style={{color: "red", fontSize: 14, lineHeight: "80%", fontWeight:600, height: 10}}>{errors.password.message}</span>}
                    </InputContainer>

                    <InputContainer>
                        <label>Confirmar Senha:</label>
                        <input type="password" {...register("confirmPassword")}/>
                        {errors.confirmPassword && <span style={{color: "red", fontSize: 14, lineHeight: "80%", fontWeight:600, height: 10}}>{errors.confirmPassword.message}</span>}
                    </InputContainer>


                    <Button type="submit">
                        Criar Conta
                    </Button>
                </Form>
                <p>
                    Já possui conta?
                    <Link href="#" to="/login"> Clique aqui.</Link>
                </p>
            </RigthContainer>
        </Container>
        </>
    )
}