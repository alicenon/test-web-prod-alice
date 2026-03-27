from spanlp.palabrota import Palabrota

def check_username(name: str):
    return Palabrota().contains_palabrota(name)