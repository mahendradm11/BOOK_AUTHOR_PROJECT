import Author from '../models/author.model.js'
export const createAuthor=async(data)=> await Author.create(data);
export const getAuthors = async () => await Author.find();
export const getAuthorById =async(id) => await Author.findOne({AuthorID:id});
export const deleteAuthor =async(id) => await Author.deleteOne({AuthorID:id});
export const updateAuthor = async(id,data) => await Author.findOneAndUpdate({AuthorID:id} ,data,{new :true});
