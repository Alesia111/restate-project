import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import '../styles/SearchBar.css';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    navigate(
      `/search?search=${encodeURIComponent(searchQuery)}&category=${category}`
    );
  };

  return (
    <Form onSubmit={handleSearch} className="search-bar">
      <Form.Select
        className="search-dropdown"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All</option>
        <option value="sale">For Sale</option>
        <option value="rent">For Rent</option>
        <option value="apartment">Apartments</option>
        <option value="villa">Villas</option>
      </Form.Select>

      <Form.Control
        type="text"
        className="search-input"
        placeholder="Search by City, Country, or Listing ID"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <Button type="submit" className="search-btn">
        <FaSearch className="search-icon" />
        Find Property
      </Button>
    </Form>
  );
};

export default Search;
