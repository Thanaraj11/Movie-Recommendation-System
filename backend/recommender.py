import pickle
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def recommend(movie):
    movies = pd.read_pickle('movies.pkl')
    similarity = pickle.load(open('similarity.pkl', 'rb'))
    
    movie = movie.lower()
    idx_list = movies[movies['title'].str.lower() == movie].index
    
    if len(idx_list) == 0:
        return []
    
    index = idx_list[0]
    distances = sorted(list(enumerate(similarity[index])), reverse=True, key=lambda x: x[1])[1:6]
    
    result = []
    for i in distances:
        result.append(movies.iloc[i[0]]['title'])
    
    return result