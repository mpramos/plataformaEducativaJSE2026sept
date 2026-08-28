export function getLoginErrorMessage(error) {
  if (error?.code === 'invalid_credentials') {
    return 'El correo o la contraseña no son correctos.'
  }

  if (error?.code === 'email_not_confirmed') {
    return 'Confirma tu correo electrónico antes de iniciar sesión.'
  }

  return 'No pudimos iniciar sesión. Inténtalo nuevamente.'
}

export function getRegisterErrorMessage(error) {
  const messages = {
    email_address_invalid: 'Ingresa un correo electrónico válido.',
    over_email_send_rate_limit:
      'Se enviaron demasiadas solicitudes. Espera unos minutos e inténtalo otra vez.',
    signup_disabled: 'El registro no está disponible en este momento.',
    user_already_exists:
      'No se pudo crear la cuenta. Si ya te registraste, intenta iniciar sesión.',
    weak_password: 'La contraseña no cumple los requisitos de seguridad.',
  }

  return (
    messages[error?.code] ??
    'No pudimos crear la cuenta. Revisa los datos e inténtalo nuevamente.'
  )
}
