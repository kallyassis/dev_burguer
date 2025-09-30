import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ImageIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Container,
  ContainerCheckbox,
  ErrorMessage,
  Form,
  Input,
  InputGrup,
  Label,
  LabelUpload,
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
});

export function EditProduct() {
  const [fileName, setFileName] = useState(null);
  const [categories, setCategories] = useState([]);

  const navigate = useNavigate();

  const {state: {product}, } = useLocation();

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get("/categories");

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
    const productFormData = new FormData();

    productFormData.append('name', data.name);
    productFormData.append('price', data.price * 100);
    productFormData.append('category_id', data.category.id);
    productFormData.append('file', data.file[0]);
    productFormData.append('offer', data.offer);

    await toast.promise(api.put(`/products/${product.id}`, productFormData), {
      pending: 'Editando  produto...',
      success: 'Produto editado com sucesso',
      error: 'Falha ao editar o produto, tente novamente'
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
          <Input type="text" {...register("name", { required: true })}
            defaultValue={product.name}/>
          <ErrorMessage>{errors?.name?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
          <Label>Preço</Label>
          <Input type="number" step={0.01} {...register("price", { required: true })}
            defaultValue={product.price / 100}/>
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
            defaultValue={product.category}
            render={({field}) => (
              <Select
                {...field}
                options={categories}
                getOptionLabel={(category) => category.name}
                getOptionValue={(category) => category.id}
                placeholder="Categorias"
                menuPortalTarget={document.body}
                defaultValue={product.category}
              />
            )}
          />
          <ErrorMessage>{errors?.category?.message}</ErrorMessage>
        </InputGrup>

        <InputGrup>
            <ContainerCheckbox>
              <input type="checkbox" defaultChecked={product.offer} {...register("offer")} />
              <Label>Produto em Oferta ?</Label>
            </ContainerCheckbox>
        </InputGrup>

        <SubmitButton>Editar Produto</SubmitButton>
      </Form>
    </Container>
  );
}
