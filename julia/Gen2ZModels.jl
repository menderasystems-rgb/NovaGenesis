module Gen2ZModels
# Modelos numéricos Julia opcionales para Gen2Z cuando aporten ventaja real.
fertility_score(energy, matter, stability, chemistry, information, time, uncertainty) =
    0.22energy + 0.22matter + 0.18stability + 0.20chemistry + 0.12information + 0.06time - 0.08uncertainty
end
