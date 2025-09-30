import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ImageIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  ErrorMessage,
  Form,
  Input,
  InputGrup,
  Label,
  LabelUpload,
  ContainerCheckbox,
  Select,
  SubmitButton,
} from "./styles.js";
import { api } from "../../../services/api.js";
import { toast } from "react-toastify";

const schema = yup.object({
  name: yup.string().required("Digite o nome do Produto"),
  price: yup
    .number()
    .positive()
    .required("Digite o preço do Produto")
    .typeError("Digite o preço do Produto"),
  category: yup.object().required("Escolha a categoria do Produto"),
  offer: yup.bool(),
  file: yup
    .mixed()
    .test("required", "Escolha um arquivo para continuar", (value) => {
      return value && value.length > 0;
    })
    .test("fileSize", "Carregue arquivos até 5mb", (value) => {
      return value && value.length > 0 && value[0].size <= 5 * 1024 * 1024;
    })
    .test("type", "Carregue imagens PNG ou JPEG", (value) => {
      return (
        value &&
        value.length > 0 &&
        (value[0].type === "image/jpeg" || value[0].type === "image/png")
      );
    }),
});

export function NewProduct() {
  const [fileName, setFileName] = useState(null);
  const [categories, setCategories] = useState([]);

    const navigate = useNavigate();

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get("/categories");

      console.log(data);
      setCategories(data);
    };

    loadCategories();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (data) => {
    const producFormData = new FormData();

    producFormData.append('name', data.name);
    producFormData.append('price', data.price * 100);
    producFormData.append('category_id', data.category.id);
    producFormData.append('file', data.file[0]);
    producFormData.append('offer', data.offer);

    await toast.promise(api.post('/products', producFormData), {
      pending: 'Adicionando produto...',
      success: 'Produto criado com sucesso',
      error: 'Falha ao adicionar o produto, tente novamente'
    });

    setTimeout(() => {
      navigate('/admin/produto');
    }, 2000);
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <InputGrup>
          <Label>Nome</Label>
          <Input type="text" {...register("name", { required: true })} />
          <ErrorMessage>{errors?.name?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
          <Label>Preço</Label>
          <Input type="number" step={0.01} {...register("price", { required: true })} />
          <ErrorMessage>{errors?.price?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
          <LabelUpload>
            <ImageIcon />
            <input
              type="file"
              {...register("file", { required: true })}
              accept="image/png, image/jpeg"
              onChange={(value) => {
                setFileName(value?.target?.files[0]?.name);
                register("file").onChange(value);
              }}
            />

            {fileName || "Upload do Produto"}
          </LabelUpload>

          <ErrorMessage>{errors?.file?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
          <Label>Categoria</Label>
          <Controller
            name="category"
            control={control}
            render={({field}) => (
              <Select
                {...field}
                options={categories}
                getOptionLabel={(category) => category.name}
                getOptionValue={(category) => category.id}
                placeholder="Categorias"
                menuPortalTarget={document.body}
              />
            )}
          />
          <ErrorMessage>{errors?.category?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
          <ContainerCheckbox>
            <input type="checkbox"  {...register("offer")} />
            <Label>Produto em Oferta ?</Label>
          </ContainerCheckbox>
        </InputGrup>

        <SubmitButton>Adicionar Produto</SubmitButton>
      </Form>
    </Container>
  );
}
