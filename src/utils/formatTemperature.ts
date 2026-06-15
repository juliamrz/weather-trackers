export const formatTemperature = (temperature: number) => {
  const rounded = Math.round(temperature);

  if (rounded > 0) {
    return `+${rounded}`;
  }

  return `${rounded}`;
};
