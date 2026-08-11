import { Client, TablesDB, ID, Query } from 'appwrite';

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject(PROJECT_ID);

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    console.log("Updating search:", searchTerm);

    const result = await tablesDB.listRows(
      DATABASE_ID,
      TABLE_ID,
      [
        Query.equal('searchTerm', searchTerm)
      ]
    );

    console.log("Existing rows:", result.rows);

    if (result.rows.length > 0) {
      const row = result.rows[0];

      await tablesDB.updateRow(
        DATABASE_ID,
        TABLE_ID,
        row.$id,
        {
          count: row.count + 1
        }
      );

      console.log("Count updated!");
    } else {
      const newRow = await tablesDB.createRow(
        DATABASE_ID,
        TABLE_ID,
        ID.unique(),
        {
          searchTerm: searchTerm,
          count: 1,
          movie_id: movie.id,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }
      );

      console.log("New row created:", newRow);
    }
  } catch (error) {
    console.error("UPDATE SEARCH ERROR:", error);
  }
};

export const getTrendingMovies = async () => {
  try {
    const result = await tablesDB.listRows(
      DATABASE_ID,
      TABLE_ID,
      [
        Query.orderDesc('count'),
        Query.limit(5)
      ]
    );
    console.log("Trending movies fetched:", result);
    return result.rows;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};