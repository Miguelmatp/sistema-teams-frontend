export interface UserPreferences {
  music: {
    genre: string | null;
    song: string | null;
  } | null;

  astrology: {
    zodiac_sign: string | null;
    moon_sign: string | null;
    sun_sign: string | null;
    rising_sign: string | null;
  } | null;

  sports: {
    sport: string | null;
    team: string | null;
  } | null;

  entertainment: {
    movie: string | null;
    movie_genre: string | null;
    superhero: string | null;
  } | null;

  pets: {
    pet: string | null;
    favorite_animal: string | null;
  } | null;

  extra: {
    crush: string | null;
    season: string | null;
    hobby: string | null;
  } | null;

  food: {
    chicken: string | null;
    dessert: string | null;
    drink: string | null;
    alcoholic_drink: string | null;
    fruit: string | null;
  } | null;
}