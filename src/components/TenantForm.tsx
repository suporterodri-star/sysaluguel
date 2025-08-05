// ✅ Use um schema de validação:
const schema = yup.object({
  name: yup.string().required(),
  cpf: yup.string().matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)
});